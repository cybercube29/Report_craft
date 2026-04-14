import SpkButton from '@/shared/@spk-reusable-components/reusable-uielements/spk-button'
import { Spinner } from 'react-bootstrap'

const FormFileUploadAction = ({ handleSubmit, loading }) => {
    return (
        <>
            <div className="d-flex gap-2 justify-content-end">
                <SpkButton Buttonvariant="primary" onClick={handleSubmit} Disabled={loading}>
                    {loading ? <Spinner as="span" animation="border" size="sm" /> : "Upload"}
                </SpkButton>
            </div>
        </>
    )
}

export default FormFileUploadAction
