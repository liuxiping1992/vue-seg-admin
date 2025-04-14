<template>
  <div>
    <v-chart :force-fit="true" :height="height" :data="data" :scale="scale">
      <v-tooltip />
      <v-axis />
      <v-line position="month*value" shape="hv" />
    </v-chart>

    <DataShow :showData="showData" ></DataShow>
  </div>
</template>

<script>
const data = [
  { month: 'Jan', value: 51 },
  { month: 'Feb', value: 91 },
  { month: 'Mar', value: 34 },
  { month: 'Apr', value: 47 },
  { month: 'May', value: 63 },
  { month: 'June', value: 58 },
  { month: 'July', value: 56 },
  { month: 'Aug', value: 77 },
  { month: 'Sep', value: 99 },
  { month: 'Oct', value: 106 },
  { month: 'Nov', value: 88 },
  { month: 'Dec', value: 56 },
];

const scale = [{
  dataKey: 'month',
  min: 0,
  max: 1,
}];

import DataShow from '../components/DataShow'
export default {
  name: "ladders-smooth-line",
  components: {DataShow},
  data() {
    return {
      data,
      scale,
      height: 400,
    };
  },

  computed:{
    showData(){
      return  JSON.stringify(data, null, 2)
    }
  },
};
</script>


<style scoped>

</style>