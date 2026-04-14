"use client";

import SpkButton from '@/shared/@spk-reusable-components/reusable-uielements/spk-button';

const CommentsTabpanel = () => {
    return (
        <>
            <ul className="list-group">

                {/* COMMENT 1 */}
                <li className="list-group-item">
                    <div className="d-flex align-items-start gap-3 flex-wrap">
                        <div>
                            <span className="avatar avatar-md avatar-rounded">
                                <img src="../../../assets/dummy-images/userdummy.jpg" alt="" />
                            </span>
                        </div>

                        <div className="flex-fill w-50">
                            <span className="fw-medium d-block mb-1">Rahul Verma (Auditor)</span>
                            <span className="d-block mb-3">
                                The uploaded **Access Control Policy.pdf** is incomplete.  
                                Please attach the latest version including Section 5 – “User Provisioning Checklist”.  
                                Also ensure that signatures are visible.
                            </span>

                            <div className="btn-list">
                                <SpkButton Buttonvariant="primary-light" Size="sm">Reply<i className="ri-reply-line ms-1"></i></SpkButton>
                                <SpkButton Buttonvariant="primary1-light" Size="sm">View Details<i className="ri-eye-line ms-1"></i></SpkButton>
                            </div>
                        </div>

                        <div className="btn-list">
                            <SpkButton Buttonvariant="primary2-light" Size="sm" Customclass="btn-icon"><i className="ri-thumb-up-line"></i></SpkButton>
                            <SpkButton Buttonvariant="primary3-light" Size="sm" Customclass="btn-icon"><i className="ri-thumb-down-line"></i></SpkButton>
                        </div>
                    </div>
                </li>

                {/* COMMENT 2 */}
                <li className="list-group-item">
                    <div className="d-flex align-items-start gap-3 flex-wrap">
                        <div>
                            <span className="avatar avatar-md avatar-rounded">
                                <img src="../../../assets/dummy-images/userdummy.jpg" alt="" />
                            </span>
                        </div>

                        <div className="flex-fill w-50">
                            <span className="fw-medium d-block mb-1">Neha Sharma (Evidence Owner)</span>
                            <span className="d-block mb-3">
                                The updated document has been uploaded with the missing section added.  
                                Kindly confirm if the format and signatures are acceptable now.
                            </span>

                            <div className="btn-list">
                                <SpkButton Buttonvariant="primary-light" Size="sm">Reply<i className="ri-reply-line ms-1"></i></SpkButton>
                                <SpkButton Buttonvariant="primary1-light" Size="sm">View Details<i className="ri-eye-line ms-1"></i></SpkButton>
                            </div>
                        </div>

                        <div className="btn-list">
                            <SpkButton Buttonvariant="primary2-light" Size="sm" Customclass="btn-icon"><i className="ri-thumb-up-line"></i></SpkButton>
                            <SpkButton Buttonvariant="primary3-light" Size="sm" Customclass="btn-icon"><i className="ri-thumb-down-line"></i></SpkButton>
                        </div>
                    </div>
                </li>

                {/* COMMENT 3 */}
                <li className="list-group-item">
                    <div className="d-flex align-items-start gap-3 flex-wrap">
                        <div>
                            <span className="avatar avatar-md avatar-rounded">
                                <img src="../../../assets/dummy-images/userdummy.jpg" alt="" />
                            </span>
                        </div>

                        <div className="flex-fill w-50">
                            <span className="fw-medium d-block mb-1">Amit Patel (Reviewer)</span>
                            <span className="d-block mb-3">
                                Verified the updated file — compliance sections look correct now.  
                                However, can you also attach **user access removal logs** for the month of July?
                            </span>

                            <div className="btn-list">
                                <SpkButton Buttonvariant="primary-light" Size="sm">Reply<i className="ri-reply-line ms-1"></i></SpkButton>
                                <SpkButton Buttonvariant="primary1-light" Size="sm">View Details<i className="ri-eye-line ms-1"></i></SpkButton>
                            </div>
                        </div>

                        <div className="btn-list">
                            <SpkButton Buttonvariant="primary2-light" Size="sm" Customclass="btn-icon"><i className="ri-thumb-up-line"></i></SpkButton>
                            <SpkButton Buttonvariant="primary3-light" Size="sm" Customclass="btn-icon"><i className="ri-thumb-down-line"></i></SpkButton>
                        </div>
                    </div>
                </li>

            </ul>

            {/* POST COMMENT SECTION */}
            <div className="p-3 mt-2 bg-light rounded">
                <div className="d-sm-flex align-items-center lh-1">
                    <div className="me-sm-3 mb-2 mb-sm-0">
                        <span className="avatar avatar-md avatar-rounded">
                            <img src="../../../assets/dummy-images/userdummy.jpg" alt="" />
                        </span>
                    </div>

                    <div className="flex-fill me-sm-2">
                        <div className="input-group timeline-task">
                            <input
                                type="text"
                                className="form-control shadow-none border"
                                placeholder="Write a comment related to this evidence..."
                            />
                            <SpkButton Buttonvariant="primary" Buttontype="button">Post</SpkButton>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CommentsTabpanel;