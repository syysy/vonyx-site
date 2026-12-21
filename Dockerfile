FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html privacy.html delete-account.html \
     styles.css theme.js i18n.js index-hero.js delete-account.js \
     favicon.png vonyx-logo.png \
     /usr/share/nginx/html/

EXPOSE 80
