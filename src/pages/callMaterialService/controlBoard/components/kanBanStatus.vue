<template>



  <a-tabs default-active-key="1" class="tabs-kanban-status">
    <a-tab-pane key="1">
      <span slot="tab">
        <a-icon type="compass"/>{{$t('kanbanStatus')}}
      </span>

      <div class="card-row-statistic">
        <a-row :gutter="16">
          <a-col :span="12">
            <a-card class="card-statistic">
              <a-statistic :title="$t('remainingKanban')" :value="this.kanbanStatus.remainingKanban" :value-style="{ color: '#3f8600' }" >
                <template #prefix>
                  <a-icon type="tag" />
                </template>
              </a-statistic>
            </a-card>
          </a-col>
          <a-col :span="12">
            <a-card class="card-statistic">
              <a-statistic :title="$t('lineRemainingKanban')" :value="this.kanbanStatus.lineRemainingKanban" :value-style="{ color: '#cf1322' }" >
                <template #prefix>
                  <a-icon type="tag" />
                </template>
              </a-statistic>
            </a-card>
          </a-col>
        </a-row>
      </div>

    </a-tab-pane>

  </a-tabs>





</template>

<script>

const config_data = {
  lastRunTime: '****-**-** **:**:**',
  remainingKanban: '**',
  lineRemainingKanban: '**',
};

export default {
  name: "kanBanStatus",
  i18n: require("./i18n-kanBanStatus"),
  components:{},

  props: {
    inputData: { requires: true },
  },

  watch: {
    inputData:{
      handler(newVal) {
        if( newVal == null ){
          this.kanbanStatus = config_data;
        }else{
          this.kanbanStatus = newVal;
        }
      },
      deep: true,
      immediate: true,
    },
  },


  data: function () {
    return {
      kanbanStatus: {},
    }
  },

  computed:{
  },


  created() {
  },


  methods: {


  },


}
</script>

<style scoped>
.tabs-kanban-status {
  background-color: #FFFFFF;
  height: 250px
}
.card-row-statistic {
  background: #ffffff;
  padding: 0px 10px 10px 10px
}
.card-statistic {
  background: #fafafa
}
</style>