  //  import { getDownloadURL, ref, uploadBytesResumable } from "firebase/storage";
  //  export default function upload (file) {
    
  //   // const storageRef = ref(storage, 'images/rivers.jpg');
  //   // const uploadTask = uploadBytesResumable(storageRef, file);

  //   // return new Promise((resolve , reject) => {
  // //   uploadTask.on('state_changed', 
  // //   (snapshot) => {
  // //   const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
  // //   console.log('Upload is ' + progress + '% done');
  // //   switch (snapshot.state) {
  // //     case 'paused':
  // //       console.log('Upload is paused');
  // //       break;
  // //     case 'running':
  // //       console.log('Upload is running');
  // //       break;
  // //   }
  // // }, 
  // // (error) => {
  // //   reject("something is wrong" + error.code);
  // // }, 
  // // () => {
  // //   getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
  // //     resolve(downloadURL);
  // //   });
  // // }
  // // );
  // // });

  //  return "../../public/favicon.png";
  // }