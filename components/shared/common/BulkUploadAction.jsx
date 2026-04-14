import { Button } from 'react-bootstrap'

const BulkUploadAction = ({ handler }) => {
  return (
    <div className='d-flex gap-2 align-items-center'>
      <p className="mb-0">
        Tip: You can also upload multiple items/data using the{" "}
        <b>Bulk Upload</b>
      </p>

      <Button
        variant="primary-transparent"
        className="btn btn-sm btn-icon rounded-pill btn-wave d-flex justify-content-center align-items-center"
        onClick={handler}
      >
        <i className="ri-upload-cloud-2-line fs-6"></i>
      </Button>
    </div>
  )
}

export default BulkUploadAction
