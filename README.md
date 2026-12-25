# app

Home assignment: a "hello world" page that shows how many apples are in the DB.

Node.js + Express for the web part, MongoDB for the data, each one in its own container. Docker Compose brings both up.

## How it looks

```mermaid
flowchart TB
    user["Browser<br/>localhost:3000"]

    subgraph host["Docker host"]
        subgraph net["compose network"]
            web["web<br/>node:26-alpine<br/>:3000"]
            db["mongodb<br/>mongo:8<br/>:27017"]
        end
        seed[("mongo-seed<br/>seed.js")]
        vol[("mongo-data")]
    end

    user <-->|3000| web
    web <-->|mongodb:27017| db
    db -.-|first start| seed
    db <-->|/data/db| vol
```


web is built from the Dockerfile, mongodb is the official image. On first start Mongo runs `seed.js`. The app connects with `MONGO_URL=mongodb://mongodb:27017`. Data is kept in the `mongo-data` volume, so changes survive `docker compose down` / `up`.

## Running it

You need Docker installed on your machine.

```
git clone https://github.com/shayyak/app.git
cd app
docker compose up --build -d
```

Open http://localhost:3000. It should say there are 5 apples.

`docker compose ps` should show both `web` and `mongodb` running.

## Checking that it reads from Mongo

```
docker compose exec mongodb mongosh store
```

then inside mongosh:

```
db.fruits.updateOne({ name: "apples" }, { $set: { qty: 7 } })
exit
```

Refresh the page and it shows 7. The query runs on every request, so no restart needed.

## Cleaning up

```
docker compose down       # containers gone, data kept
docker compose down -v    # data gone too, next up starts from 5 again
```

## Files

- `app.js` - the Express server
- `Dockerfile` - builds the web image
- `compose.yaml` - the two services and the volume
- `mongo-seed/seed.js` - initial data

## Seed data

```
[
  { "_id": 1, "name": "apples",   "qty": 5, "rating": 3 },
  { "_id": 2, "name": "bananas",  "qty": 7, "rating": 1, "microsieverts": 0.1 },
  { "_id": 3, "name": "oranges",  "qty": 6, "rating": 2 },
  { "_id": 4, "name": "avocados", "qty": 3, "rating": 5 }
]
```

## Things I left out on purpose

No username/password on Mongo. The repo is public and has to run with one command, so the password would just end up in the compose file anyway. In a real setup I'd add `MONGO_INITDB_ROOT_USERNAME`/`PASSWORD` from secrets and not publish 27017 (it's only open so I can look at the DB from my machine).
