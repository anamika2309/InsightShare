
import { BrowserRouter, Route, Routes } from "react-router-dom"

import Main from "./Component/Layout/Main"
import Error from "./Component/Pages/Error"

import Login from "./Component/auth/Login"
import AdminMain from "./Component/Layout/AdminMain"
import Dashboard from "./Component/Admin/Page/Dashboard"
import Registration from "./Component/auth/Registration"
import { ToastContainer } from "react-toastify"
import AddCourse from "./Component/Admin/Course/AddCourse"
import ManageCourse from "./Component/Admin/Course/MangeCourse"
import AddSubject from "./Component/Admin/Subject/AddSubject"
import ManageSubject from "./Component/Admin/Subject/ManageSubject"
import EditSubject from "./Component/Admin/Subject/EditSubject"
import AddMaterial from "./Component/Admin/Material/AddMaterial"
import ManageMaterial from "./Component/Admin/Material/ManageMaterial"
import AddPlaylist from "./Component/Admin/Playlist/AddPlaylist"
import ManagePlaylist from "./Component/Admin/Playlist/ManagePlaylist"
import AddFlashcard from "./Component/Admin/Flashcard/AddFlashcard"
import ManageFlashcard from "./Component/Admin/Flashcard/ManageFlashcard"
import AddFlashcardItem from "./Component/Admin/FlashcardItem/AddFlashcardItem"
import ManageFlashcardItem from "./Component/Admin/FlashcardItem/ManageFlashcardItem"
import EditCourse from "./Component/Admin/Course/EditCourse"
import EditMaterial from "./Component/Admin/Material/EditMaterial"
import EditPlaylist from "./Component/Admin/Playlist/EditPlaylist"
import EditFlashcard from "./Component/Admin/Flashcard/EditFlashcard"
import EditFlashcardItem from "./Component/Admin/FlashcardItem/EditFlashcardItem"
import AddRequest from "./Component/Admin/Request/AddRequest"
import ManageRequest from "./Component/Admin/Request/ManageRequest"
import EditRequest from "./Component/Admin/Request/EditRequest"
import ViewCourse from "./Component/User/ViewCourse"
import ViewSubject from "./Component/User/ViewSubject"
import ViewMaterial from "./Component/User/ViewMaterial"
import ViewPlaylist from "./Component/User/ViewPlaylist"

import ViewFlashcardItems from "./Component/User/ViewFlashcardItems"
import ViewRequests from "./Component/User/ViewRequests"
import UserDashboard from "./Component/User/UserDashboard"
import Profile from "./Component/User/Profile"
import UpdateProfile from "./Component/User/UpdateProfile"
import ChangePassword from "./Component/User/ChangePassword"
function App() {
  

  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main/>}>
        <Route path="/" element={<ViewCourse />} /> 
        <Route path="/*" element={<Error/>}/>
        <Route path ="/Login" element={<Login/>}/>
        <Route path ="/Registration" element={<Registration/>}/>  
        <Route path="/viewsubject/:courseId" element={<ViewSubject />} />
        <Route path='/material' element={<AddMaterial/>}/> 
       <Route path="/viewmaterial/:courseId/:subjectId" element={<ViewMaterial/>}/>
       <Route path='/managematerial' element={<ManageMaterial/>}/> 
        <Route path="edit/material/:id" element={<EditMaterial />} />
         <Route path="edit/playlist/:id" element={<EditPlaylist />} />
       <Route path="/viewplaylist" element={<ViewPlaylist />} />
       <Route path='/playlist' element={<AddPlaylist/>}/>      
        <Route path='/manageplaylist' element={<ManagePlaylist/>}/> 
        <Route path='/flashcarditem' element={<AddFlashcardItem />} />
       <Route path="/viewflashcarditem" element={<ViewFlashcardItems />} />
        <Route path='/manageflashcarditem' element={<ManageFlashcardItem/>}/> 
        <Route path="edit/flashcarditem/:id" element={<EditFlashcardItem />} />  
        <Route path="/viewrequest" element={<ViewRequests />} />
        <Route path='/request' element={<AddRequest />} />
           <Route path="edit/request/:id" element={<EditRequest />} />    
        <Route path='/managerequest' element={<ManageRequest/>}/> 
         <Route path='/dashboard' element={<UserDashboard />} />  
            <Route path='/profile' element={<Profile />} />  
          <Route path="/updateprofile/:id" element={<UpdateProfile />} />
   <Route path="/changepassword/:id" element={<ChangePassword />} />

        </Route>
        
      
        <Route path="/admin" element={<AdminMain />}>
      <Route path="/admin/course" element={<AddCourse />} /> 
       <Route path="/admin/managecourse" element={<ManageCourse />} /> 
         <Route path="edit/course/:id" element={<EditCourse />} /> 
         <Route path="/admin/subject" element={<AddSubject />} />  
        <Route path="/admin/managesubject" element={<ManageSubject />} /> 
         <Route path="edit/subject/:id" element={<EditSubject />} />  
         <Route path="/admin/managesubject" element={<ManageSubject />} /> 
         <Route path="edit/material/:id" element={<EditMaterial />} />
         <Route path='/admin/flashcard' element={<AddFlashcard/>}/>
         <Route path='/admin/manageflashcard' element={<ManageFlashcard/>}/> 
         <Route path="edit/flashcard/:id" element={<EditFlashcard />} />  
         <Route path='/admin/managerequest' element={<ManageRequest/>}/>   
      <Route path="/admin/dashboard" element={<Dashboard />} />      
      </Route>
      </Routes>
      </BrowserRouter>
      <ToastContainer/>
    </>
  )
}

export default App
