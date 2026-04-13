FROM debian:latest
LABEL org.opencontainers.image.authors="Zywenn Alex <ZywennAlex@gmail.com>" \
      org.opencontainers.image.version="1.0.0" \
      org.opencontainers.image.description="A simple Debian-based image for my application" \
      org.opencontainers.image.source="github.com" \
      org.opencontainers.image.url="myurl.com"
RUN apt update && apt install -y cowsay fortune
COPY entrypoint.sh /
RUN chmod +x ./entrypoint.sh
ENTRYPOINT ["/entrypoint.sh"]