docker swarm init
docker compose up -d --build
docker compose ps

docker compose up -d --scale webapp=5
while($true) { Invoke-RestMethod http://localhost; Start-Sleep -Seconds 0.5 }

