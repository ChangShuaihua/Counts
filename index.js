const fs = require('fs')
const path = require('path')
const path1 = path.join(__dirname,'raw_data.text' )
const path2 = path.join(__dirname,'report.text' )
fs.readFile( path1 , 'utf8', function (err, dataStr) { 
  if (err) {
    return console.log('读取文件失败！' + err.message);
  }
  console.log('读取文件成功！' + dataStr);
  const arr = dataStr.split(',')
   const newArr = []
  arr.forEach(item => {
    items = item.split('=')
    newArr.push(items)
  });
 console.log(newArr);
 const newArr1 = []
 for(let i =0 ;i < newArr.length;i++){
  if(newArr[i][2] >=90){
    newArr1.push(`[⭐优秀]${newArr[i][0]}-${newArr[i][1]}:${newArr[i][2]} `)
  }else if(newArr[i][2] >=60&&newArr[i][2] < 90){
    newArr1.push(`[✅合格]${newArr[i][0]}-${newArr[i][1]}:${newArr[i][2]} `)
  }else if(newArr[i][2] >=0&&newArr[i][2] < 60){
    newArr1.push(`[❌不及格]${newArr[i][0]}-${newArr[i][1]}:${newArr[i][2]} `)
  }
 }
 console.log(newArr1);
 fs.writeFile(path2, newArr1.join('\r\n') ,function (err) { 
  if (err) {
    return console.log('写入文件失败！' + err.message);
  } 
} )
})