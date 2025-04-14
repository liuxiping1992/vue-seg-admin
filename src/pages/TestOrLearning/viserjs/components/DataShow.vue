<template>

  <div>
    <a-button type="primary" @click="show">显示数据</a-button>
    <prism-editor
        class="my-editor"
        v-show="isShow"
        v-model="showData"
        :highlight="highlighter"
        line-numbers readonly
    ></prism-editor>

  </div>

</template>



<script>
import { PrismEditor } from 'vue-prism-editor';
import 'vue-prism-editor/dist/prismeditor.min.css';
import { highlight, languages } from 'prismjs/components/prism-core';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/themes/prism-tomorrow.css';






export default {
  name: "DataShow",
  components: {PrismEditor},

  props: {
    showData: { requires: true },
  },
  data() {
    return {
      isShow: false,
    };
  },

  methods: {
    highlighter(code) {
      return highlight(code, languages.js);
    },
    show(){

      this.isShow = !this.isShow;
    },

  },
};
</script>



<style lang="less" scoped >
/* required class */
.my-editor {
  /* we dont use `language-` classes anymore so thats why we need to add background and text color manually */
  background: #2d2d2d;
  color: #ccc;

  /* you must provide font-family font-size line-height. Example: */
  font-family: Fira code, Fira Mono, Consolas, Menlo, Courier, monospace;
  font-size: 14px;
  line-height: 1.5;
  padding: 5px;
}

/* optional class for removing the outline */
.prism-editor__textarea:focus {
  outline: none;
}
</style>
