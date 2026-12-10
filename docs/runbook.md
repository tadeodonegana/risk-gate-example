# Runbook

## Restart the API

```sh
kubectl rollout restart deployment/acme-shop-api -n shop
```

## Check the health endpoint

```sh
curl https://api.acme-shop.example/health
```

The API runs in the `shop` namespace. Use `kubectl get pods -n shop` to see the pods.
