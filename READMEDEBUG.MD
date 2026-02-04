🧪 STEP 1: DESCRIBE THE MYSQL POD (MOST IMPORTANT)

Run this exact command:
kubectl describe pod mysql-6575d544c4-cdgs7

ROOT CAUSE (NO GUESSING)
From the Events section:
FailedMount: configmap "mysql-init" not found

✅ OPTION A (RECOMMENDED): CREATE THE mysql-init CONFIGMAP
Since you likely have an init.sql file, this is the correct fix.
1️⃣ Go to MySQL folder
cd E:\DEVOPS\car-management-k8s\k8s\mysql

Make sure you have:
init.sql
2️⃣ Create the ConfigMap
kubectl create configmap mysql-init --from-file=init.sql

Verify:
kubectl get configmap mysql-init
3️⃣ Restart MySQL pod
kubectl delete pod mysql-6575d544c4-cdgs7
Deployment will recreate it.
4️⃣ Watch it start
kubectl get pods -w

You should see:
mysql-xxxxx   1/1   Running
🎉 DONE


2️⃣ Create the ConfigMap
From the same folder:
kubectl create configmap mysql-init --from-file=init.sql


Verify:
kubectl get configmap mysql-init

<--------------------------------------------------------------------------------------------->
🔁 SAME API, DIFFERENT URL
Who is calling	API URL
Browser	https://api.car.local/api/...
Frontend Pod	http://backend-service:5000/api/...
Same backend code, different access path.