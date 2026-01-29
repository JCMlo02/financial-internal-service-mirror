from app.main import app
from mangum import Mangum

# Lambda entrypoint
lambda_handler = Mangum(app)
