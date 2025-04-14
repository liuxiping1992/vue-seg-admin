<template>
  <common-layout>
    <div class="top">
      <div class="header">
        <img alt="logo" class="logo" src="@/assets/img/logoLogin.png" />
      </div>
      <!--  <span class="title">{{systemName}}</span> -->
    </div>
    <div class="login">

      <a-form @submit="onSubmit" :form="form">
        <a-tabs size="large" :tabBarStyle="{textAlign: 'center'}" style="padding: 0 2px;">
          <a-tab-pane tab="账户密码登录" key="1">
            <a-alert type="error" :closable="true" v-if="error" :message="error" @close='onClose' showIcon style="margin-bottom: 24px;" />
            <a-form-item>
              <a-input
                  autocomplete="autocomplete"
                  size="large"
                  placeholder="NT账号 / 工号"
                  v-decorator="['name', {rules: [{ required: true, message: '请输入账户名', whitespace: true}]}]"
              >
                <a-icon slot="prefix" type="user" />
              </a-input>
            </a-form-item>
            <a-form-item>
              <a-input-password
                  size="large"
                  placeholder="NT账号密码"
                  autocomplete="autocomplete"
                  v-decorator="['password', {rules: [{ required: true, message: '请输入密码', whitespace: true}]}]"
              >
                <a-icon slot="prefix" type="lock" />
              </a-input-password>
            </a-form-item>
            <div>
              <div style="float: right">
                <span class="login_help" @click="loginHelp"><a-icon type="question-circle" theme="filled" style="padding-right: 2px" />登入提示</span>
              </div>
            </div>
          </a-tab-pane>
        </a-tabs>

        <a-form-item>
          <a-button :loading="logging" style="width: 100%;margin-top: 24px;" size="large" htmlType="submit" type="primary" class="seg-button-primary">登录</a-button>
        </a-form-item>

      </a-form>
    </div>




  </common-layout>
</template>

<script>

// 通用布局，仅包含内容区和页脚的简单布局，项目中常用于注册、登录或展示页面
import CommonLayout from '@/layouts/CommonLayout'

import {login} from '@/services/userService/systemUser'
import {setAuthorization} from '@/utils/request'
import {loadRoutesAddRoot} from '@/utils/routerUtil'
//import {MyIcon} from '@/utils/icon-ant'
import XEUtils from "xe-utils";
import {mapMutations} from 'vuex'

export default {
  name: 'Login',

  // 注册全局组件
  components: {CommonLayout},


  data () {
    return {
      logging: false,
      error: '',
      form: this.$form.createForm(this),
    }
  },

  computed: {
    systemName () {
      return this.$store.state.setting.systemName
    }
  },

  // 方法
  methods: {
    ...mapMutations('account', ['setUser', 'setSystemUser', 'setPermissions', 'setRoles']),

    onSubmit (e) {
      e.preventDefault()
      this.form.validateFields((err) => {
        if (!err) {
          this.logging = true
          const name = this.form.getFieldValue('name')
          const password = this.form.getFieldValue('password')
          login(name, password)
              .then(this.afterLogin)
              .catch(() => {
                this.logging = false
              });
        }
      })
    },

    afterLogin(res) {
      this.logging = false
      const loginRes = res
      if (loginRes.code == 200) {
        /* 1.提取数据对象 */
        const {user, systemUser, permissions, roles} = loginRes.data
        /* 2.数据放到浏览器中 */
        this.setUser(user)
        this.setSystemUser(systemUser)
        this.setPermissions(permissions)
        this.setRoles(roles)
        /* 3.登入令牌 放到浏览器Cookie中 */
        setAuthorization({token: loginRes.data.token, expireAt: new Date(loginRes.data.expireAt)})

        /* 4-1. 加载路由 */
        loadRoutesAddRoot(loginRes.data.routesTree);
        /* 4-2. 弹窗提示成功 */
        this.$message.success(loginRes.msg, 3)
        
        // 检查是否有保存的重定向URL
        const redirectUrl = localStorage.getItem('redirect_url')
        if (redirectUrl) {
          // 清除保存的URL
          localStorage.removeItem('redirect_url')
          // 重定向到原始请求的URL
          this.$router.push(redirectUrl)
        } else {
          // 没有重定向URL，使用默认页面
          this.autoGoPages(systemUser)
        }
      } else {
        this.error = loginRes.msg
      }
    },

    onClose() {
      this.error = false
    },

    /* 登入提示 */
    loginHelp() {
      const h = this.$createElement;
      this.$info({
        title: '登入提示信息',
        content: h('div', {}, [
          h('h3', '方式一：'),
          h('p', '使用NT账号(电脑账号)登入...'),
          h('h3', '方式二：'),
          h('p', '工号登入，初始密码为身份证号...'),
          h('h3', '方式三：'),
          h('p', '在个人中心关联完成NT账号和工号绑定后，用户名可是使用NT账号或者工号，密码必须是NT账号的密码...'),
        ]),
        onOk() {},
      });
    },

    /* 跳转页面 */
    autoGoPages(sysUser){
      let goPage = "demo";
      const sysUserType = XEUtils.get(sysUser, 'type');
      if( sysUserType !== 'NTWTS'){
        goPage = "personalCenter";
      }
      console.log(goPage)
      this.$router.push('/demo');
      /* 跳转页面
      switch (goPage) {
        case "personalCenter":
          this.$router.push('/personalCenter');
          break;
        case "demo":
          this.$router.push('/demo');
          break;
        default:
          this.$router.push('/demo');
          break;
      }
       */
    },




  }
}
</script>

<style lang="less" scoped>
.login_help {
  cursor: pointer;
  font-size: 13px;
  color: #005286;
}
.common-layout{
  .top {
    text-align: center;
    .header {
      height: 44px;
      line-height: 44px;
      a {
        text-decoration: none;
      }
      .logo {
        height: 44px;
        vertical-align: top;
        margin-right: 16px;
      }
      .title {
        font-size: 33px;
        color: @title-color;
        font-family: 'Myriad Pro', 'Helvetica Neue', Arial, Helvetica, sans-serif;
        font-weight: 600;
        position: relative;
        top: 2px;
      }
    }
    .desc {
      font-size: 14px;
      color: @text-color-second;
      margin-top: 12px;
      margin-bottom: 40px;
    }
  }
  .login{
    width: 368px;
    margin: 0 auto;
    @media screen and (max-width: 576px) {
      width: 95%;
    }
    @media screen and (max-width: 320px) {
      .captcha-button{
        font-size: 14px;
      }
    }
    .icon {
      font-size: 24px;
      color: @text-color-second;
      margin-left: 16px;
      vertical-align: middle;
      cursor: pointer;
      transition: color 0.3s;

      &:hover {
        color: @primary-color;
      }
    }
  }
}
</style>
