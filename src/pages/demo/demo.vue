<template>
  <!--
    <div class="new-page" :style="`min-height: ${pageMinHeight}px`">
      <iframe style="width: 100%; height: 100%;" src="/static/ppp.pdf"></iframe>
    </div>
  -->

  <div>


    <div class="box" style="margin-top: -28px;">
      <carousel-3d
          :autoplay="true"
          :autoplayTimeout="3000"
          :perspective="10"
          :display="7"
          :loop="false"
          :animationSpeed="1000"
          :width="200"
          :height="200"
          :border="0"
          :minSwipeDistance="1"
          :inverseScaling="1000"
          :space="400"
          :controlsHeight="50"
      >
        <slide :index="index" :key="index" v-for="(sys, index) in productsList" >
          <template slot-scope="obj">
            <el-image
                style="width: 200px;height: 200px"
                fit="fill"
                :src="cardAvatar[sys.imgSrc]"
                @click="imgClick(sys,obj)"
            />
          </template>
        </slide>
      </carousel-3d>
    </div>





    <a-row
        :gutter="[{ xl: 16, lg: 16, md: 8, sm: 0, xs: 0 },16]"
        style="margin-top: -28px;"
    >
      <a-col
          :xxl="6" :xl="8" :lg="12" :md="12" :sm="24" :xs="24"
          class="animated"
          @mouseenter="onEnterTd"
          @mouseleave="onLeaveTd"
          @click="onClick"
          :key="index" v-for="(sys, index) in sysList"
      >
        <a target="_blank" :href="sys.href" >
          <a-card hoverable >
            <el-image
                style="width: 100%; height: 100%"
                slot="cover"
                alt="example"
                :src="cardAvatar[sys.imgSrc]"
            />
            <a-card-meta class="card-meta-flex">
              <a-avatar slot="avatar" :src="cardAvatar.SEG_logo" size="large" />
              <div class="card-meta-title over-hidden" slot="title">
                {{ sys.title }}
              </div>
            </a-card-meta>


          </a-card>
        </a>
      </a-col>
    </a-row>

    <!--  调试监控使用
    <a-card title="开发监控---目前放置的连接清单" style="margin: 100px">
      <pre class="language-bash">
        开发监控----{{ JSON.stringify(sysList, null, 2) }}
      </pre>
    </a-card>
    -->

  </div>

</template>

<script>
import {mapState} from 'vuex'
import "animate.css"
import { Carousel3d, Slide } from 'vue-carousel-3d'

export default {
  name: 'Demo',
  i18n: require('./i18n'),
  components: { Carousel3d, Slide },

  data() {
    return {
      span: 6,
      sysList: [
        { title:'劳勤',
          imgSrc: 'LaoQing',
          href:'https://a6.coho.net.cn:91/Login/LoginOn',
        },
        { title:'TEF Cloud & Traceability',
          imgSrc: 'TEF_Cloud',
          href:'http://10.219.129.77:3010',
        },
        { title:'BRM MES System',
          imgSrc: 'BRM_MES',
          href:'http://10.219.129.71',
        },
        { title:'Project Management System',
          imgSrc: 'Project_Management',
          href:'http://10.219.129.74:8050/main.html',
        },

        { title:'E-SMC',
          imgSrc: 'ESMC',
          href:'http://10.219.129.59:8094/edashboard/views/index.html',
        },
        { title:'MOE1 LPC',
          imgSrc: 'LPC',
          href:'http://10.219.129.21:8095/edashboard/views/lpcBoard.html',
        },
        { title:'MOE2 LPC',
          imgSrc: 'LPC',
          href:'http://10.219.129.21:8098/edashboard/views/lpcBoard.html',
        },
        { title:'MOE3 LPC',
          imgSrc: 'LPC',
          href:'http://10.219.129.21:8097/edashboard/views/lpcBoard.html',
        },


        { title:'PL_MES',
          imgSrc: 'PL_MES',
          href:'http://10.219.129.7/OISPortal/WebLogin.aspx?',
        },
        { title:'E-Skill Monitor',
          imgSrc: 'TQS2',
          href:'http://10.219.129.20:8087/tqs/logon.jsp',
        },
        { title:'TQS',
          imgSrc: 'TQS',
          href:'http://10.219.129.21:8089/',
        },

        { title:'TEF4 device maintenance system',
          imgSrc: 'TEF3_TPM',
          href:'http://10.219.129.74:8090/main.html',
        },
        { title:'TEF3 device maintenance system',
          imgSrc: 'TEF3_TPM',
          href:'http://10.219.129.74:8070/main.html',
        },
        { title:'FAG5_MES',
          imgSrc: 'FAG5_MES',
          href:'http://10.219.129.43:8080/mes/',
        },
        { title:'PVS5_MES',
          imgSrc: 'PVS5_MES',
          href:'http://10.219.129.76:3090/traceability/views/index.html',
        },


      ],

      productsList:[
        { imgSrc: 'Products_1'},
        { imgSrc: 'Products_2'},
        { imgSrc: 'Products_3'},
        { imgSrc: 'Products_4'},
        { imgSrc: 'Products_5'},
        { imgSrc: 'Products_6'},
        { imgSrc: 'Products_7'},
        { imgSrc: 'Products_8'},
        { imgSrc: 'Products_9'},
        { imgSrc: 'Products_10'},
      ],

    }
  },

  computed: {
    ...mapState('setting', ['pageMinHeight']),
    desc() {
      return this.$t('description')
    },
    // 卡片插图的配置
    cardAvatar() {
      const Products_1 = require(`@/assets/productsImg/Products_1.png`);
      const Products_2 = require(`@/assets/productsImg/Products_2.png`);
      const Products_3 = require(`@/assets/productsImg/Products_3.png`);
      const Products_4 = require(`@/assets/productsImg/Products_4.png`);
      const Products_5 = require(`@/assets/productsImg/Products_5.png`);
      const Products_6 = require(`@/assets/productsImg/Products_6.png`);
      const Products_7 = require(`@/assets/productsImg/Products_7.png`);
      const Products_8 = require(`@/assets/productsImg/Products_8.png`);
      const Products_9 = require(`@/assets/productsImg/Products_9.png`);
      const Products_10 = require(`@/assets/productsImg/Products_10.png`);

      const seg_010 = require(`@/assets/img/general/seg_010.png`);
      const seg_011 = require(`@/assets/img/general/seg_011.png`);
      const seg_012 = require(`@/assets/img/general/seg_012.png`);


      const SEG_logo = require(`@/assets/img/general/SEG-logo.png`);
      const seg_001 = require(`@/assets/img/general/seg_001.jpg`);
      const BRM_MES = require(`@/assets/otherSysImg/BRM_MES.png`);
      const TQS = require(`@/assets/otherSysImg/TQS.png`);
      const TQS2 = require(`@/assets/otherSysImg/TQS2.png`);
      const LaoQing = require(`@/assets/otherSysImg/LaoQing.png`);
      const TEF_Cloud = require(`@/assets/otherSysImg/TEF_Cloud.png`);
      const TEF3_TPM = require(`@/assets/otherSysImg/TEF3_TPM.png`);
      const Project_Management = require(`@/assets/otherSysImg/Project_Management.png`);
      const ESMC = require(`@/assets/otherSysImg/ESMC.png`);
      const LPC = require(`@/assets/otherSysImg/LPC.png`);
      const PL_MES = require(`@/assets/otherSysImg/PL_MES.png`);
      const FAG5_MES = require(`@/assets/otherSysImg/FAG5_MES.png`);
      const PVS5_MES = require(`@/assets/otherSysImg/PVS5_MES.png`);



      return {
        SEG_logo, seg_001, BRM_MES, TQS, TQS2, LaoQing, TEF_Cloud, TEF3_TPM, Project_Management, ESMC, LPC, PL_MES, FAG5_MES, PVS5_MES,
        Products_1, Products_2, Products_3, Products_4, Products_5, Products_6, Products_7,
        Products_8, Products_9, Products_10, seg_010, seg_011, seg_012
      };
    },
  },

  methods: {
    //鼠标点击的事件。
    onClick(e) {
      var rect2 = e.currentTarget;
      rect2.classList.remove('pulse');//pulse heartBeat zoomIn
    },
    //鼠标进入的事件。
    onEnterTd(e) {
      var rect2 = e.currentTarget;
      rect2.classList.add('pulse');
    },
    //鼠标离开的事件。
    onLeaveTd(e) {
      var rect2 = e.currentTarget;
      rect2.classList.remove('pulse');
    },


    imgClick(data,obj) {
      console.log(data,obj)
    }

  },

}
</script>

<style scoped lang="less">
@import "index";
</style>