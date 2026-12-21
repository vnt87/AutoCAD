package app.soma.mobile.ai

data class QuestionOption(val label: String, val description: String = "")

/** One interview question, like `ask_user` of the desktop app: short answers to tap, and the person can always type their own. */
data class Question(val question: String, val header: String, val options: List<QuestionOption>, val multi: Boolean = false)

// The design loop itself (write model.py, build, fix build errors) runs on the server since the jobs were added, so that it
// finishes while the phone sleeps: python/soma/agent.py and jobs.py. The phone only submits a job and follows it (JobClient).
