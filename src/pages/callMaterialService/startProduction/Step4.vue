<template>
  <div style="max-width: 500px; margin: 40px auto 0; text-align: center">
    <result :title="$t('success')" :is-success="true" />
    <a-button type="primary" @click="goToCallMaterialServiceMenu">{{$t('back')}}</a-button>
  </div>
</template>

<script>
import Result from '@/components/result/Result'
export default {
  name: 'Step4',
  i18n: require('./i18n'),
  components: {Result},
  methods: {
    goToCallMaterialServiceMenu () {
      this.$router.push('/callMaterialService/callMaterialServiceMenu');
    }
  }
}
</script>

<style scoped>

</style>
