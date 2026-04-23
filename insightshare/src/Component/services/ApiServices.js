import axios from "axios";
const BASEURL="http://localhost:7000"
class ApiServices{
    getToken(){
        let token=sessionStorage.getItem("token")
        return {
            headers:{
                Authorization:token
            }
        }
    }

    allCourse(){
        return axios.post(BASEURL+"/apis/course/all")
    }
    AddMaterial(formData) {
  return axios.post(BASEURL + "/apis/material/add", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: sessionStorage.getItem("token"), // or use this.getToken().headers.Authorization
    },
  });
}



        AllUser(){
            return axios.post(BASEURL+"/apis/student/all")
        }
        AllSubject(){
            return axios.post(BASEURL+"/apis/subject/getall")
        }
        AddPlaylist(formData) {
        return axios.post(BASEURL + "/apis/playlist/add", formData, {
            headers: {
          "Content-Type": "application/json",
        },
         });
       }
     AddFlashcard(formData) {
        return axios.post(BASEURL + "/apis/flashcard/add", formData, {
            headers: {
          "Content-Type": "application/json",
        },
         });
       }   
       singleSubject(data){
        return axios.post("http://localhost:7000/apis/subject/single",data)
       }
       updateSubject(data){
        return axios.post("http://localhost:7000/apis/subject/update",data)
       }
       singleCourse(data){
        return axios.post("http://localhost:7000/apis/course/getsingle",data)
       }
       updateCourse(data){
        return axios.post("http://localhost:7000/apis/course/update",data)
       }
       singleMaterial(data){
        return axios.post("http://localhost:7000/apis/material/single",data)
       }
       updateMaterial(data){
        return axios.post("http://localhost:7000/apis/material/update",data)
       }
       singlePlaylist(data){
        return axios.post("http://localhost:7000/apis/playlist/single",data)
       }
       updatePlaylist(data){
        return axios.post("http://localhost:7000/apis/playlist/update",data)
       }
       singleFlashcard(data){
        return axios.post("http://localhost:7000/apis/flashcard/single",data)
       }
       updateFlashcard(data){
        return axios.post("http://localhost:7000/apis/flashcard/update",data)
       }
     singleFlashcardItem(data){
      return axios.post("http://localhost:7000/apis/flashitem/single",data)
     } 
     updateFlashcardItem(data){
      return axios.post("http://localhost:7000/apis/flashitem/update",data)
     }
     allFlashcards(data){
      return axios.post("http://localhost:7000/apis/flashcard/all",data)
     }
     AddRequest(data){
      return axios.post("http://localhost:7000/apis/request/add",data)
     }
     AllStudent(data){
      return axios.post("http://localhost:7000/apis/student/all",data)
     }
     AllMaterial(data){
      return axios.post("http://localhost:7000/apis/material/all",data)
     }
     RequestPagination(data){
      return axios.post("http://localhost:7000/apis/request/pagination",data)
     }
    UpdateRequestStatus(data){
      return axios.post("http://localhost:7000/apis/request/statusupdate",data)
    }
  SingleRequest(data){
    return axios.post("http://localhost:7000/apis/request/single",data)
  }
  UpdateRequest(data){
    return axios.post("http://localhost:7000/apis/request/update",data)
  }
  AllCourse(data){
    return axios.post("http://localhost:7000/apis/course/all",data)
  }
  AllMaterial(data){
    return axios.post("http://localhost:7000/apis/material/all",data)
  }
  AllPlaylist(data){
    return axios.post("http://localhost:7000/apis/playlist/all",data)
  }
  AllRequest(data){
    return axios.post("http://localhost:7000/apis/request/all",data)
  }
  AllFlashcard(data){
    return axios.post("http://localhost:7000/apis/flashitem/all")
  }
     getsingleStudent(data){
      return axios.post("http://localhost:7000/apis/student/getsingle",data)
     }
    updateStudent(data) {
  return axios.post("http://localhost:7000/apis/student/update", data)
}

}



export default new ApiServices