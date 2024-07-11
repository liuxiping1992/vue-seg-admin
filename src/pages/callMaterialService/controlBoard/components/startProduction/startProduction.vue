<template>
  <a-card :bordered="false" :style="`height: ${cardHeight}`">
    <a-steps class="steps" :current="current" >
      <a-step :title="$ta('write|production|info')" />
      <a-step :title="$ta('edit|component|info')" />
      <a-step :title="$ta('confirm|component|info')" />
      <a-step :title="$t('complete')" />
    </a-steps>
    <div class="content">
      <step1
        v-if="current === 0"
        :formData="formData"
        @nextStep="nextStep"
      ></step1>
      <step2
        v-if="current === 1"
        :formData="formData"
        @nextStep="nextStep"
        @prevStep="prevStep"
      ></step2>
      <step3
        v-if="current === 2"
        :formData="formData"
        @nextStep="nextStep"
        @prevStep="prevStep"
      ></step3>
      <step4 v-if="current === 3" @prevStep="prevStep" @finish="finish"></step4>
    </div>
    <!--  调试监控使用
    <pre class="language-bash">
      开发监控----{{ JSON.stringify(formData, null, 2) }}
    </pre>
    -->
  </a-card>
</template>

<script>
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";
import XEUtils from "xe-utils";
import {mapState} from "vuex";

const formDataEmpty = {
  loadCascader: false,
  cascadermValue: null,
  cascaderOptions: [],
  lineCode: undefined,
  material: undefined,
  loadSource: true,
  sourceTableData: [],
  targetTableData: [],
};

export default {
  name: "startProduction",
  i18n: require("./i18n"),
  components: { Step1, Step2, Step3, Step4 },

  props: {
    inputData: { requires: true },
  },

  watch: {
    inputData:{
      handler(newVal) {
        if( XEUtils.get(newVal, 'lineCode', null) != null ){
          XEUtils.set(this.formData, 'loadCascader', true);
          XEUtils.set(this.formData, 'lineCode', XEUtils.get(newVal, 'lineCode'));
        }
      },
      deep: true,
      immediate: true,
    },
  },

  data() {
    return {
      current: 0,
      formData: XEUtils.omit(formDataEmpty),
    };
  },
  computed: {
    ...mapState('setting', ['pageMinHeight']),
    cardHeight() {
      return this.pageMinHeight ? this.pageMinHeight+ 'px' : '100vh'
    },
    desc() {
      return this.$t("pageDesc");
    },
  },
  methods: {

    //下一页回调
    nextStep() {
      if (this.current < 3) {
        this.current += 1;
      }
    },
    //上一页回调
    prevStep() {
      if (this.current > 0) {
        this.current -= 1;
      }
    },
    //完成的回调
    finish() {
      this.formData = XEUtils.omit(formDataEmpty);
      this.current = 0;
      this.$emit('onStartProduct');
    },

  },
};
</script>

<style lang="less" scoped>
.steps {
  max-width: 950px;
  margin: 16px auto;
}
</style>