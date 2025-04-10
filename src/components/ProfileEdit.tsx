import { useState } from 'react';
import {Modal} from "react-bootstrap";

const EditModal = () => {
    const [Editing, setEditing] = useState(false);

    const toggleEditing = () => setEditing(!Editing);
    return (
        <Modal className="container modal-body">
            123213124
        </Modal>
    )
}
function ProfileEdit() {
    return(
        <button className="d-flex align-content-center justify-content-center" onClick={EditModal(true)}> 123</button>
    )
}


export default ProfileEdit;