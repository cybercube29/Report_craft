'use client';

import Pageheader from "@/shared/layouts-components/page-header/pageheader";
import ViewProject from "./ViewProject";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getProjectById } from "@/shared/redux/reportProject/thunk";


const ViewProjectFC = () => {
    const { id } = useParams(); // 🔥 URL se id
    const dispatch = useDispatch();

    useEffect(() => {
        if (id) {
            dispatch(getProjectById(id)); // 🔥 thunk call
        }
    }, [id, dispatch]);

    return (
        <>
            <Pageheader
                title="Dashboard"
                currentpage="My Project"
                activepage="My Projects"
            />
            <ViewProject />
        </>
    );
};

export default ViewProjectFC;