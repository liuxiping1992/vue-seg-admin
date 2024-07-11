<template>
  <div>

    <p>partLeave</p>
    <p>{{this.warehouseId}}</p>


  </div>
</template>

<script>
export default {
  name: "partLeave",
  components: {},
  i18n: require("./i18n-partLeave"),




  props: {
    warehouseId: { requires: true },
  },



  methods: {
    /**
     *  由pop组件中的方法 调用
     *  this.$refs.[pop组件中.子组件.ref].onHandleChange();
     **/
    onHandleChange() {
      this.$message.success("partLeave ===> 处理更改",2);

      setTimeout(() => {
        this.doSomething();
      }, 3000)


    },
    /** 处理更改 完成 **/
    okHandleChange(){
      // 返回给  pop组件中.[子组件.@okHandleChange] 再由 @okHandleChange关联方法
      this.$emit('okHandleChange', true);
    },
    /** 处理更改 错误 **/
    errHandleChange(){
      // 返回给  pop组件中.[子组件.@okHandleChange] 再由 @okHandleChange关联方法
      this.$emit('okHandleChange', false);
    },


    /* 做一些事 */
    doSomething(){
      // 执行完成 调用方法 告诉pop组件
      this.okHandleChange();
    },


  },






}
</script>

<style scoped>

</style>