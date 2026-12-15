FROM mysql:8.0
ENV MYSQL_DATABASE=inventory_management
COPY inventory_management.sql /docker-entrypoint-initdb.d/01-init.sql
EXPOSE 3306
