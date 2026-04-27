# 🚀 Redis Setup in WSL (Start / Stop / Verify – Port 6379)

This guide explains how to install, start, stop, and verify Redis inside WSL (Windows Subsystem for Linux).  
By default, Redis runs on **port 6379** and can be connected using RedisInsight.

---

## 📦 1️⃣ Install Redis (If Not Installed)

```bash
sudo apt update
sudo apt install redis-server -y
```

Check installed version:

```bash
redis-server --version
```

---

# ▶️ 2️⃣ START REDIS

## ✅ Start Redis as a Service (Recommended)

```bash
sudo service redis-server start
```

OR

```bash
sudo systemctl start redis
```

---

## ✅ Start Redis Manually

### Foreground Mode (runs in current terminal)

```bash
redis-server
```

Stop it using:

```bash
Ctrl + C
```

---

### Background Mode (Daemon)

```bash
redis-server --daemonize yes
```

---

# 🔍 3️⃣ VERIFY REDIS IS RUNNING

## Check Using redis-cli

```bash
redis-cli ping
```

If Redis is running, output will be:

```
PONG
```

---

## Check If Port 6379 Is Active

```bash
sudo lsof -i :6379
```

OR

```bash
netstat -tulnp | grep 6379
```

You should see:

```
127.0.0.1:6379
```

---

# 🖥 4️⃣ CONNECT TO REDISINSIGHT

Use the following configuration:

- Host: `127.0.0.1`
- Port: `6379`
- Password: (leave empty if default)

Click **Connect**

---

# 🛑 5️⃣ STOP REDIS

## If Running as Service

```bash
sudo service redis-server stop
```

OR

```bash
sudo systemctl stop redis
```

---

## If Running in Background (Daemon)

```bash
redis-cli shutdown
```

---

## Force Stop (If Needed)

```bash
sudo pkill redis-server
```

---

# ❌ 6️⃣ CONFIRM REDIS IS STOPPED

```bash
redis-cli ping
```

If stopped, you will see:

```
Could not connect to Redis at 127.0.0.1:6379: Connection refused
```

---

# ⚡ Quick Commands Summary

Start Redis:

```bash
sudo service redis-server start
```

Stop Redis:

```bash
sudo service redis-server stop
```

Check Status:

```bash
redis-cli ping
```

---

✅ Redis runs on **Port 6379** by default inside WSL.