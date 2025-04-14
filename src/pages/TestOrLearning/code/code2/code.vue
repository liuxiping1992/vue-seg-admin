<template>
  <prism-editor
      class="my-editor"
      v-model="code"
      :highlight="highlighter"
      line-numbers
  ></prism-editor>


</template>



<script>
import { PrismEditor } from 'vue-prism-editor';
import 'vue-prism-editor/dist/prismeditor.min.css';
import { highlight, languages } from 'prismjs/components/prism-core';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/themes/prism-tomorrow.css';


import {code} from "./code/index.js";




export default {
  components: {
    PrismEditor,
  },
  data() {
    return {
      code: code.moreToMore
    };
  },
  methods: {
    highlighter(code) {
      return highlight(code, languages.js);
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
