<template>

  <div>
    <a-button shape="round" icon="double-left" @click="onBackRouter" style="margin-bottom: 10px;margin-left: 10px">
      {{$t('back')}}
    </a-button>
  </div>


</template>

<script>
export default {
  name: "backRouter",
  i18n: require("./i18n-backRouter"),

  methods: {
    /** 返回上一页 **/
    onBackRouter() {
      this.$router.back();
    },
  }



}
</script>

<style scoped>

</style>