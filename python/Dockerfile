# Build service for the mobile app (python/soma/server.py). It runs Python that a language model wrote:
# keep it in a container and set a CPU and memory limit. It also runs the design jobs (python/soma/jobs.py), which call the
# language model: it needs outbound HTTPS to the model provider (api.openai.com, auth.openai.com), and no other secrets. From the repository root:
#   docker build -f python/Dockerfile -t soma-server .
#   docker run --rm -p 8787:8787 -e SOMA_SERVER_TOKEN=<at least 16 random characters> \
#     --read-only --tmpfs /tmp --cpus 4 --memory 4g --pids-limit 256 --cap-drop ALL soma-server
# To also serve the app's download page on /dl (no token, newest .apk of the folder), add:
#   -v /path/to/apks:/apk:ro -e SOMA_APK_DIR=/apk
# To also keep the app's saved designs, photos and versions on the server (the app's own cloud, python/soma/store.py), mount a
# folder that uid 10001 may write; the links to look at (/s/<id>, open without the token) need it as well (chown 10001 /path/to/data) and point the server at it; it stays --read-only otherwise:
#   -v /path/to/data:/data -e SOMA_DATA_DIR=/data
# Reach it from the phone over your LAN, Tailscale or a reverse proxy with HTTPS (the token travels in a header).
FROM debian:bookworm-slim AS python
ENV UV_PYTHON_INSTALL_DIR=/opt/soma/python UV_LINK_MODE=copy
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates curl && rm -rf /var/lib/apt/lists/*
COPY --from=ghcr.io/astral-sh/uv:0.9.8 /uv /usr/local/bin/uv
COPY python /src/python
RUN uv venv --python 3.12 /opt/soma/venv \
 && uv pip install --python /opt/soma/venv/bin/python -r /src/python/requirements-base.txt \
 && uv pip install --python /opt/soma/venv/bin/python /src/python

FROM debian:bookworm-slim
# the libraries OCCT, gmsh and VTK load
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates libgl1 libglu1-mesa libgomp1 libxrender1 libxft2 libxinerama1 libxcursor1 libxext6 libsm6 libice6 \
 && rm -rf /var/lib/apt/lists/* \
 && useradd --create-home --uid 10001 soma
COPY --from=python /opt/soma /opt/soma
RUN mkdir /data && chown soma /data
VOLUME /data
USER soma
ENV PATH=/opt/soma/venv/bin:$PATH HOME=/home/soma
EXPOSE 8787
HEALTHCHECK CMD python -c "import urllib.request as u; u.urlopen('http://127.0.0.1:8787/v1/health')"
CMD ["soma", "serve-http", "--host", "0.0.0.0", "--port", "8787"]
