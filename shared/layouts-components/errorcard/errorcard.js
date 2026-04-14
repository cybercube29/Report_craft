import React from 'react'

const ErrorCard = () => {
    return (
        <>
            <Card className="p-4 d-flex align-items-center justify-content-center shadow-sm border-0">
                <i className="ri-error-warning-line fs-3 text-danger mb-2"></i>
                <p className="text-danger mb-0">Failed to load data.</p>
            </Card>
        </>
    )
}

export default ErrorCard
