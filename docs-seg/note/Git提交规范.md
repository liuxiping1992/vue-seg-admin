
## Git提交规范
> - feat:           新功能（feature）
> - fix:            修补bug
> - docs:           文档（documentation）
> - style:          格式（不影响代码运行的变动）
> - refactor:       代码重构（即不是新增功能，也不是修改bug的代码变动）
> - chore:          构建过程或辅助工具的变动
> - revert:         撤销，版本回退
> - perf:           性能优化
> - test：           测试
> - improvement:    改进
> - build:          打包
> - ci:             持续集成


#### 切换分支
> - git checkout [branch_name]     
> git checkout master

#### 本地版本回退
> - git reset --hard [commit_id]    
> git reset --hard daf5cfec176f7b4ab0f11912e84555ec01297e4e
>> - 只进行对commit操作的回退，不影响工作区的文件
>> - git reset --soft [commit_id]    
>> git reset --soft 934545f975dad2b6a925292aa6bfd21e3d290467

#### 合并分支
>> - 首先切换到目标分支（master）分支上
>> - git checkout [branch_name]   
>> git checkout master
> - 把源分支（dev）的代码合并到目标分支（master）上，并且加上注释
> - git merge [源分支名]  -m "[注释]"     
> git merge dev-lxp -m "Merge: 合并dev-lxp分支上的修改"

#### 合并某个分支上的单个commit
>> - 首先切换到目标分支（master）分支上
>> - git checkout [branch_name]  
>> git checkout master
> - 把源分支（dev）的单个commit并到目标分支（master）上
> - git cherry-pick [commit_id]  
> git cherry-pick daf5cfec176f7b4ab0f11912e84555ec01297e4e



#### 查看远程地址起的别名
> - git remote -v

#### 查看远程仓库信息
> - git remote show [origin_name]  
> git remote show SEG-TEF5

#### 将本地仓库推送到远程仓库
> - git push [origin_name] [branch_name]  
> git push SEG-TEF5 master   
> git push SEG-TEF5 master  -f
