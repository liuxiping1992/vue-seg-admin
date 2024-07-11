## 参考
### 1.手摸手教你用Docker部署web前端vue项目
https://blog.csdn.net/weixin_46918091/article/details/135518898?ops_request_misc=&request_id=&biz_id=102&utm_term=vue%20%E9%83%A8%E7%BD%B2docker&utm_medium=distribute.pc_search_result.none-task-blog-2~all~sobaiduweb~default-2-135518898.142^v100^pc_search_result_base5&spm=1018.2226.3001.4187
### 1.Docker 安装 Nginx 容器 (完整详细版)
https://blog.csdn.net/BThinker/article/details/123507820?ops_request_misc=%257B%2522request%255Fid%2522%253A%2522171393776416800226585035%2522%252C%2522scm%2522%253A%252220140713.130102334..%2522%257D&request_id=171393776416800226585035&biz_id=0&utm_medium=distribute.pc_search_result.none-task-blog-2~all~top_positive~default-1-123507820-null-null.142^v100^pc_search_result_base5&utm_term=Nginx%20docker&spm=1018.2226.3001.4187



## 一、下载Nginx镜像
docker pull nginx:latest


## 二、创建挂载目录
mkdir -p /docker/nginx/vue_1/conf
mkdir -p /docker/nginx/vue_1/log
mkdir -p /docker/nginx/vue_1/html


## 三、获得容器中的文件，到刚刚创建的目录中
### 生成容器
docker run --name vue_1 -p 5055:80 -d nginx
### 将容器nginx.conf文件复制到宿主机
docker cp vue_1:/etc/nginx/nginx.conf /docker/nginx/vue_1/conf/nginx.conf
### 将容器conf.d文件夹下内容复制到宿主机
docker cp vue_1:/etc/nginx/conf.d /docker/nginx/vue_1/conf/conf.d
### 将容器中的html文件夹复制到宿主机
docker cp vue_1:/usr/share/nginx/html /docker/nginx/vue_1/
### 关闭该容器vue_1
docker stop vue_1
### 删除该容器vue_1
docker rm vue_1


## 四、正式的创建容器vue_1
docker run \
-p 5055:80 \
--name vue_1 \
-v /docker/nginx/vue_1/conf/nginx.conf:/etc/nginx/nginx.conf \
-v /docker/nginx/vue_1/conf/conf.d:/etc/nginx/conf.d \
-v /docker/nginx/vue_1/log:/var/log/nginx \
-v /docker/nginx/vue_1/html:/usr/share/nginx/html \
-d nginx:latest