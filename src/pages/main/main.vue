<template>
  <div><h1>这是主页</h1></div>
</template>

<script>
import {mapState} from 'vuex'
export default {
  name: 'main',
  computed: {
    ...mapState('setting', ['pageMinHeight']),
    minHeight() {
      return this.pageMinHeight ? this.pageMinHeight + 'px' : '100vh'
    }
  }
}
</script>

<style scoped lang="less">
</style>
