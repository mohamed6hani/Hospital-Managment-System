# Local scaffold API examples

These examples require the optional development service stack. They do not operate the browser demo, which uses localStorage. The auth endpoint trusts its requested role and is only suitable for a local scaffold.

## Get a demonstration JWT

```bash
curl -sk https://localhost:8443/auth/login -H 'content-type: application/json' \
  -d '{"username":"demo-registrar","role":"registrar"}'
```

## Create a fictional patient (REST)

```bash
TOKEN=... # paste the access_token from the demonstration login
curl -sk https://localhost:8443/patient -H "authorization: Bearer $TOKEN" \
  -H 'content-type: application/json' -d '{"mrn":"DEMO-MRN-1001"}'
```

The GraphQL gateway's patient calls do not yet propagate a bearer token to the guarded patient API; complete that integration before using its example mutation.
