package app.soma.mobile.data

import app.soma.mobile.ai.Cloud
import app.soma.mobile.ai.PutResult
import app.soma.mobile.ai.VersionInfo
import kotlinx.coroutines.runBlocking
import org.json.JSONObject
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Assert.fail
import org.junit.Before
import org.junit.Test
import java.io.File
import java.io.IOException
import java.nio.file.Files

private class ServerDesign(var rev: Int, var json: JSONObject, val photos: MutableMap<String, ByteArray> = mutableMapOf(), var model: Boolean = false)

private class FakeCloud : Cloud {
    val designs = mutableMapOf<String, ServerDesign>()
    var offline = false
    val committed = mutableListOf<String>()
    private fun net() { if (offline) throw IOException("offline") }

    override suspend fun list(): List<CloudDesign> { net(); return designs.map { (id, d) -> CloudDesign(id, d.json.optString("title"), d.json.optLong("updated"), d.rev, emptyList(), d.model) } }
    override suspend fun get(id: String): JSONObject { net(); val d = designs.getValue(id); return JSONObject(d.json.toString()).put("rev", d.rev).put("hasModel", d.model) }
    override suspend fun put(id: String, baseRev: Int, design: JSONObject): PutResult {
        net()
        val cur = designs[id]
        if ((cur?.rev ?: 0) != baseRev) return PutResult.Conflict(cur!!.rev, JSONObject(cur.json.toString()))
        val d = cur ?: ServerDesign(0, design).also { designs[id] = it }
        d.rev += 1; d.json = JSONObject(design.toString())
        return PutResult.Ok(d.rev, d.photos.keys.toSet())
    }
    override suspend fun putPhoto(id: String, name: String, bytes: ByteArray) { net(); designs.getValue(id).photos[name] = bytes }
    override suspend fun download(id: String, name: String, dest: File): Boolean {
        net()
        val d = designs.getValue(id)
        val bytes = if (name == "model.glb") (if (d.model) "glb".toByteArray() else null) else d.photos[name]
        bytes ?: return false
        dest.parentFile?.mkdirs(); dest.writeBytes(bytes); return true
    }
    override suspend fun commit(id: String, buildId: String): Boolean { net(); committed += buildId; designs.getValue(id).model = true; return true }
    override suspend fun delete(id: String) { net(); designs.remove(id) }
    override suspend fun snapshot(id: String, label: String) = VersionInfo(1, label, 0)
    override suspend fun versions(id: String) = emptyList<VersionInfo>()
    override suspend fun version(id: String, n: Int) = JSONObject()
    override suspend fun export(modelPy: String, format: String, parameters: Map<String, Any>) = "x" to ByteArray(0)
}

private class MemoryDeletes : PendingDeletes {
    private val s = mutableSetOf<String>()
    override fun all() = s.toSet()
    override fun add(id: String) { s += id }
    override fun remove(id: String) { s -= id }
}

class SyncManagerTest {
    private lateinit var store: DesignStore
    private lateinit var cloud: FakeCloud
    private lateinit var deletes: MemoryDeletes
    private lateinit var sync: SyncManager

    @Before fun setUp() {
        store = DesignStore(Files.createTempDirectory("soma-sync").toFile())
        cloud = FakeCloud()
        deletes = MemoryDeletes()
        sync = SyncManager(store, cloud, deletes)
    }

    private fun local(id: String = "11111111-1111-1111-1111-111111111111", title: String = "Box", dirty: Boolean = true, rev: Int = 0, photos: List<String> = emptyList(), build: String? = null): Design {
        val d = Design(id, title, 1000, listOf(Turn("a box", "A box.", photos.size, photos)), "code", null, listOf("Box"), dirty = dirty, rev = rev, pendingBuild = build)
        photos.forEach { store.savePhoto(id, it, it.toByteArray()) }
        store.save(d)
        return d
    }

    @Test fun `push sends the design, its photos and keeps the build`() = runBlocking {
        val d = local(photos = listOf("photo-1.jpg"), build = "b".repeat(32))
        sync.push(d.id)
        val s = cloud.designs.getValue(d.id)
        assertEquals(1, s.rev)
        assertEquals(setOf("photo-1.jpg"), s.photos.keys)
        assertTrue(s.model)
        val saved = store.get(d.id)!!
        assertEquals(1, saved.rev); assertFalse(saved.dirty); assertEquals(null, saved.pendingBuild)
        // the phone-only fields do not go to the server
        assertFalse(s.json.has("dirty")); assertFalse(s.json.has("glb"))
    }

    @Test fun `an unreachable server leaves the design waiting`() = runBlocking {
        val d = local()
        cloud.offline = true
        try { sync.push(d.id); fail() } catch (_: IOException) {}
        assertTrue(store.get(d.id)!!.dirty)
        cloud.offline = false
        sync.syncAll()
        assertFalse(store.get(d.id)!!.dirty)
        assertEquals(1, cloud.designs.getValue(d.id).rev)
    }

    @Test fun `a change on both sides keeps the other copy and the phone's version wins`() = runBlocking {
        val d = local(title = "Mine", dirty = false, rev = 0)
        sync.push(d.id)                                           // rev 1 on both
        cloud.designs.getValue(d.id).apply { rev = 2; json.put("title", "Theirs") } // another phone saved
        store.save(store.get(d.id)!!.copy(title = "Mine, edited", dirty = true))
        sync.push(d.id)
        assertEquals("Mine, edited", cloud.designs.getValue(d.id).json.getString("title"))
        assertEquals(3, cloud.designs.getValue(d.id).rev)
        val copy = store.list().single { it.id != d.id }
        assertEquals("Theirs (other device)", copy.title)
        assertTrue(copy.dirty); assertEquals(0, copy.rev)
        sync.syncAll()                                           // the copy goes up as a design of its own
        assertEquals(2, cloud.designs.size)
    }

    @Test fun `a write that went through but whose reply was lost is not a conflict`() = runBlocking {
        val d = local()
        // the server already holds exactly what the phone is about to send, as revision 1
        cloud.designs[d.id] = ServerDesign(1, JSONObject(DesignJson.toJson(d, false).toString()))
        sync.push(d.id)
        assertEquals(1, store.list().size)                       // no "(other device)" copy
        assertEquals(1, cloud.designs.getValue(d.id).rev)
        val saved = store.get(d.id)!!
        assertEquals(1, saved.rev); assertFalse(saved.dirty)
    }

    @Test fun `pull lists server only designs and applies newer ones to clean copies`() = runBlocking {
        val d = local(dirty = false, rev = 0); sync.push(d.id)
        cloud.designs["22222222-2222-2222-2222-222222222222"] = ServerDesign(1, JSONObject().put("id", "x").put("title", "From elsewhere").put("updated", 5))
        cloud.designs.getValue(d.id).apply { rev = 2; json.put("title", "Renamed elsewhere"); model = true }
        val only = sync.pull()
        assertEquals(listOf("From elsewhere"), only.map { it.title })
        val updated = store.get(d.id)!!
        assertEquals("Renamed elsewhere", updated.title); assertEquals(2, updated.rev); assertNotNull(updated.glb)
    }

    @Test fun `download brings a server design with its photos`() = runBlocking {
        val id = "33333333-3333-3333-3333-333333333333"
        val json = JSONObject("""{"id":"$id","title":"Case","updated":9,"code":"c","parts":["A"],"turns":[{"prompt":"p","summary":"s","images":1,"photos":["photo-1.jpg"]}]}""")
        cloud.designs[id] = ServerDesign(4, json, mutableMapOf("photo-1.jpg" to "jpg".toByteArray()), model = true)
        val d = sync.download(id)
        assertEquals(4, d.rev); assertFalse(d.dirty)
        assertEquals("jpg", store.photoFile(id, "photo-1.jpg").readText())
        assertTrue(store.glbFile(d.glb!!).isFile)
    }

    @Test fun `a delete the server missed is retried`() = runBlocking {
        val d = local(); sync.push(d.id)
        cloud.offline = true
        sync.deleteRemote(d.id)
        assertEquals(setOf(d.id), deletes.all())
        cloud.offline = false
        sync.syncAll()
        assertTrue(deletes.all().isEmpty()); assertTrue(cloud.designs.isEmpty())
    }
}
