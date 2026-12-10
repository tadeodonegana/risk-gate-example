resource "aws_db_instance" "orders" {
  identifier          = "acme-shop-orders"
  engine              = "postgres"
  engine_version      = "17"
  instance_class      = "db.t4g.medium"
  allocated_storage   = 50
  deletion_protection = true
}
