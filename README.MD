car-management/
├── k8s/
│   ├── mysql/
│   │   ├── mysql-pvc.yaml
│   │   ├── mysql-deployment.yaml
│   │   └── mysql-service.yaml
│   ├── backend/
│   │   ├── backend-secret.yaml
│   │   ├── backend-deployment.yaml
│   │   └── backend-service.yaml
│   ├── frontend/
│   │   ├── frontend-deployment.yaml
│   │   └── frontend-service.yaml
│   └── ingress.yaml
├── backend/
│   ├── Dockerfile
│   └── index.js
└── frontend/
    ├── Dockerfile
    └── src/


STEP 1: BUILD DOCKER IMAGES (LOCAL)

cd backend
docker build -t car-backend .
Verify: docker images
---------------------------
Frontend image
cd ../frontend
docker build -t car-frontend .

STEP 2: INSTALL NGINX INGRESS CONTROLLER (ONE TIME)
Run once only:
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.9.6/deploy/static/provider/cloud/deploy.yaml
Wait until ready:
kubectl get pods -n ingress-nginx
You MUST see:
ingress-nginx-controller   Running

STEP 3: APPLY MYSQL (FIRST — VERY IMPORTANT)

cd k8s/mysql
1️⃣ Persistent Volume Claim
kubectl apply -f mysql-pvc.yaml
2️⃣ MySQL Deployment
kubectl apply -f mysql-deployment.yaml
3️⃣ MySQL Service
kubectl apply -f mysql-service.yaml
---------
Verify:
kubectl get pods
kubectl get svc
--------------
Wait until MySQL pod is:
Running

🔵 STEP 4: APPLY BACKEND
cd ../backend
1️⃣ Secret
kubectl apply -f backend-secret.yaml
2️⃣ Deployment
kubectl apply -f backend-deployment.yaml
3️⃣ Service
kubectl apply -f backend-service.yaml
-------------
Verify:
kubectl get pods
kubectl logs deployment/backend
---------
Backend must be Running, not CrashLoop.

🔵 STEP 4: APPLY BACKEND
cd ../backend
1️⃣ Secret
kubectl apply -f backend-secret.yaml
2️⃣ Deployment
kubectl apply -f backend-deployment.yaml
3️⃣ Service
kubectl apply -f backend-service.yaml

Verify:
-----------------------
kubectl get pods
kubectl logs deployment/backend
------------------------
Backend must be Running, not CrashLoop.

STEP 6: APPLY INGRESS
cd ..
kubectl apply -f ingress.yaml
Verify:
kubectl get ingress


🖥️ STEP 7: UPDATE HOSTS FILE (LOCAL PC)

Docker Desktop ingress listens on 127.0.0.1

Edit hosts file
Windows (Run Notepad as Admin)
C:\Windows\System32\drivers\etc\hosts

Mac / Linux
sudo nano /etc/hosts

Add:
127.0.0.1 frontend.local

(Use the same host you defined in ingress.yaml)

🌐 STEP 8: ACCESS THE APPLICATION
Open browser:
http://frontend.local

🎉 SUCCESS PATH
Browser
 → Ingress
 → frontend-service
 → frontend-pod
 → backend-service
 → backend-pod
 → mysql-service
 → mysql-pod



 🧠 Key principle (MEMORIZE THIS)

Ingress is ONLY for traffic coming FROM OUTSIDE the cluster.
Ingress is NEVER used for pod-to-pod traffic inside the cluster.

Frontend Pod
   ↓
backend-service (ClusterIP)
   ↓
kube-proxy
   ↓
One backend pod
✔️ This happens inside Kubernetes
✔️ No browser involved
✔️ No Ingress involved

🌍 Where NGINX Ingress actually fits
Ingress comes into play ONLY at the very edge — when traffic comes from your browser.

🔁 FULL REAL FLOW (COMPLETE PICTURE)
Browser (outside cluster)
   ↓
NGINX Ingress Controller
   ↓
frontend-service (ClusterIP)
   ↓
Frontend Pod
   ↓
backend-service (ClusterIP)
   ↓
Backend Pod

👉 Notice:
Ingress appears only once
It sits before the frontend
Backend is never exposed

🔍 Why Ingress is NOT used between frontend & backend
Because:
Kubernetes has built-in DNS
Kubernetes has built-in load balancing
Services already solve this problem

Using Ingress internally would be:
Slower ❌
More complex ❌
Less secure ❌




🟢 STEP 3: REBUILD FRONTEND IMAGE (IMPORTANT)

Since frontend runs inside a container, you MUST rebuild.
From project root:
cd frontend
docker build -t car-frontend .

🟢 STEP 4: RESTART FRONTEND PODS

Go to K8s frontend folder:

cd ..\k8s\frontend
kubectl rollout restart deployment frontend

Or delete pods:
kubectl delete pod -l app=frontend
🟢 STEP 5: VERIFY FRONTEND POD IS RUNNING
kubectl get pods

Wait until:
frontend-xxxxx   1/1   Running