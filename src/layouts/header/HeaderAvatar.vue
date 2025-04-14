<template>
  <a-dropdown>
    <div class="header-avatar" style="cursor: pointer">
      <a-avatar class="avatar" size="small" shape="circle" :src="user.avatar"/>
      <span class="name">{{systemUser.userFullName}}</span>
    </div>
    <a-menu :class="['avatar-menu']" slot="overlay">
      <a-menu-item>
        <a-icon type="user"/>
        <span @click="goPersonalCenter">{{$t('personalCenter')}}</span>
      </a-menu-item>
      <!--
      <a-menu-item>
        <a-icon type="setting"/>
        <span>设置</span>
      </a-menu-item>
      -->
      <a-menu-divider/>
      <a-menu-item @click="logout">
        <a-icon style="margin-right: 8px;" type="poweroff"/>
        <span>{{$t('logout')}}</span>
      </a-menu-item>
    </a-menu>
  </a-dropdown>
</template>

<script>
import {mapGetters} from 'vuex'
import {logout} from '@/services/userService/systemUser'

export default {
  name: 'HeaderAvatar',
  i18n: require("./i18n-headerAvatar"),

  computed: {
    ...mapGetters('account', ['systemUser','user']),
  },
  methods: {
    logout() {
      logout().then(()=>{
        console.log('logout')
        this.$router.push('/login')
      }).catch(err=>{
        this.$router.push('/login')
      })

    },
    goPersonalCenter(){
      this.$router.push({ name: "personalCenter" });
      //this.$router.push('/personalCenter')
    }
  }
}
</script>

<style lang="less">
.header-avatar {
  display: inline-flex;

  .avatar, .name {
    align-self: center;
  }

  .avatar {
    margin-right: 8px;
  }

  .name {
    font-weight: 500;
  }
}

.avatar-menu {
  width: 150px;
}

</style>
