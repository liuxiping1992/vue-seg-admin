

const testData = {
    lineMaterialStatus:{
        lineCode: 'FAG4',
        status: 1,
        material: '0001.107.073',
        quantity: '9999',
        startProduceTime: '2018-04-24 18:00:00',
        stopCalculateTime: '2018-04-24 18:00:00',
    },
    kanBanStatus: {
        lastRunTime: '2018-04-24 18:00:00',
        remainingKanban: 99989,
        lineRemainingKanban: 123,
    },
    productionQuantity:{
        title: 'FAG4-ST1020-10203',
        data: [
            {hourNumber: "7", quantity: 10, timeFrame:'07:00:00 - 07:59:59'},
            {hourNumber: "8", quantity: 20, timeFrame:'08:00:00 - 08:59:59'},
            // {hourNumber: "9", quantity: 12, timeFrame:'09:00:00 - 09:59:59'},
            // {hourNumber: "10", quantity: 56, timeFrame:'10:00:00 - 10:59:59'},
            // {hourNumber: "11", quantity: 67, timeFrame:'11:00:00 - 11:59:59'},
            // {hourNumber: "12", quantity: 89, timeFrame:'12:00:00 - 12:59:59'},
            // {hourNumber: "13", quantity: 43, timeFrame:'13:00:00 - 13:59:59'},
            // {hourNumber: "14", quantity: 56, timeFrame:'14:00:00 - 14:59:59'},
            // {hourNumber: "15", quantity: 55, timeFrame:'15:00:00 - 15:59:59'},
        ]
    },
    callKanBan:[
        { id: 1, component: '0001.107.001', pvbCode: 'pvb-11sd', state: 1, callType: 1},
        { id: 1, component: '0001.107.001', pvbCode: 'pvb-11sd', state: 2, callType: 2},
        { id: 1, component: '0001.107.001', pvbCode: 'pvb-11sd', state: 3, callType: 1},
        { id: 1, component: '0001.107.001', pvbCode: 'pvb-11sd', state: 4, callType: 1},
        { id: 1, component: '0001.107.001', pvbCode: 'pvb-11sd', state: 5, callType: 1},
    ],
    componentUseCount: [
        { id: 1, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'},
        { id: 2, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'},
        { id: 2, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'},
        { id: 2, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'},
        { id: 2, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'},
        { id: 2, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'},
        { id: 2, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'},
        { id: 2, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'},
        { id: 2, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'},
        { id: 2, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'},
        { id: 2, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'},
        { id: 2, lineCode:'FAG4', component: '0001.107.073', pvbCode: 'pvb-11sd', useCount:'45', residue:'10'}
    ],
    productionMaterialNeed:[
        { id: 1, lineCode:'FAG4', material: '0001.107.073', quantity: 1, type: 1, state: 1, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'},
        { id: 2, lineCode:'FAG4', material: '0001.107.073', quantity: 2, type: 2, state: 2, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'},
        { id: 2, lineCode:'FAG4', material: '0001.107.073', quantity: 2, type: 2, state: 2, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'},
        { id: 2, lineCode:'FAG4', material: '0001.107.073', quantity: 1, type: 1, state: 1, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'},
        { id: 2, lineCode:'FAG4', material: '0001.107.073', quantity: 1, type: 1, state: 1, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'},
        { id: 2, lineCode:'FAG4', material: '0001.107.073', quantity: 1, type: 1, state: 1, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'},
        { id: 2, lineCode:'FAG4', material: '0001.107.073', quantity: 1, type: 1, state: 1, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'},
        { id: 2, lineCode:'FAG4', material: '0001.107.073', quantity: 1, type: 1, state: 1, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'},
        { id: 2, lineCode:'FAG4', material: '0001.107.073', quantity: 1, type: 1, state: 1, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'},
        { id: 2, lineCode:'FAG4', material: '0001.107.073', quantity: 1, type: 1, state: 1, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'},
        { id: 2, lineCode:'FAG4', material: '0001.107.073', quantity: 1, type: 1, state: 1, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'},
        { id: 2, lineCode:'FAG4', material: '0001.107.073', quantity: 1, type: 1, state: 1, startTime:'2018-04-24 18:00:00', endTime:'2018-04-24 18:00:00'}
    ],
    productionBOM: [
        { id: 1, material: '0001.107.073', component: '0001.107.001', quantity: '1'},
        { id: 2, material: '0001.107.073', component: '0001.107.002', quantity: '2'},
        { id: 3, material: '0001.107.073', component: '0001.107.003', quantity: '2'},
        { id: 4, material: '0001.107.073', component: '0001.107.004', quantity: '2'},
        { id: 5, material: '0001.107.073', component: '0001.107.005', quantity: '2'},
        { id: 6, material: '0001.107.073', component: '0001.107.006', quantity: '2'},
        { id: 7, material: '0001.107.073', component: '0001.107.007', quantity: '2'},
        { id: 8, material: '0001.107.073', component: '0001.107.008', quantity: '2'},
        { id: 9, material: '0001.107.073', component: '0001.107.009', quantity: '2'},
        { id: 10, material: '0001.107.073', component: '0001.107.010', quantity: '2'},
        { id: 11, material: '0001.107.073', component: '0001.107.011', quantity: '2'},
        { id: 12, material: '0001.107.073', component: '0001.107.012', quantity: '2'}
    ],
}

const emptyData = {
    lineMaterialStatus: null,
    kanBanStatus: null,
    productionQuantity: null,
    callKanBan: null,
    componentUseCount: null,
    productionMaterialNeed: null,
    productionBOM: null
}


export {testData,emptyData}