FROM python:3.11-slim

WORKDIR /app

RUN apt-get update && apt-get install -y default-mysql-client

RUN pip install faker mysql-connector-python

CMD ["bash"]


