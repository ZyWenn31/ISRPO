FROM debian:latest

RUN apt update && \
    apt install -y aview imagemagick && \
    apt clean

# Каталог для изображений
RUN mkdir /images

# Копируем исходное изображение
COPY image.png /images/source.png

# Конвертируем PNG → PPM (PNM family)
RUN convert /images/source.png /images/image.ppm

# entrypoint
COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

ENTRYPOINT ["/entrypoint.sh"]