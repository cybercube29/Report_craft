import SpkButton from '@/shared/@spk-reusable-components/reusable-uielements/spk-button'
import { Spinner } from 'react-bootstrap'

const FormSaveResetAction = ({ handleSubmit, loading }) => {
    return (
        <>
            <div className="d-flex gap-2 justify-content-end">
                <SpkButton Buttonvariant="info">Reset</SpkButton>
                <SpkButton Buttonvariant="primary" onClick={handleSubmit} Disabled={loading}>
                    {loading ? <Spinner as="span" animation="border" size="sm" /> : "Save"}
                </SpkButton>
            </div>
        </>
    )
}

export default FormSaveResetAction
