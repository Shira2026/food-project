// const proudState={
//     proudArr:[
//         {id:1,name:"Croissant",price:122},
//         {id:2,name:"Macaron",price:322},
//         {id:3,name:"Éclair",price:65},
//         {id:4,name:"Baklava",price:12},
//     ],
//     selectproud:null
// };
// export const ReducerProduct =(state=proudState,action)=>{
//     switch(action.type){
//         case "PROUD_ADDED":
//             action.proud.id=state.proudArr[state.proudArr.length-1].id+1;
//             return{
//                 proudArr:[...state.proudArr,action.proud],
//                 selectproud: state.selectproud
//             }
//         case "PROUD_SELECTED":
//               return{
//                 proudArr:state.proudArr,
//                 selectproud:action.payload
//               }
//         case "PROUD_DELETED":
//             let newArr=state.proudArr.filter(item=>item.id!==action.payload);
//             return{
//                 proudArr:newArr,
//                 selectproud: state.selectproud
//             }
//     }
//     return state;
// }