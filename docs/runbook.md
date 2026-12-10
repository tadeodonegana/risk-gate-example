# Runbook

## Restart the API

```sh
kubectl rollout restart deployment/acme-shop-api -n shop
```

## Check the health endpoint

```sh
curl https://api.acme-shop.example/health
```
