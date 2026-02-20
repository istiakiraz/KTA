import React from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import KTALearningProgress from './KTALearningProgress';
import ThinkersAcademyLearningProgress from './ThinkersAcademyLearningProgress';

export default function LearningProgressSwitcher() {
    const location = useLocation();
    const item = location.state?.item;
    // console.log(item)

    if (!item) {
        return <Navigate to="/parent/enrolled" replace />;
    }

    const providerName = item?.provider?.name;

    if (providerName === "Thinkers Academy") {
        return <ThinkersAcademyLearningProgress item={item} />;
    }


    return <KTALearningProgress item={item} />;
}
