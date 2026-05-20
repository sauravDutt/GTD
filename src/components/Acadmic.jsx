
import LCAC from './LCAC';

import SchoolIcon from '@mui/icons-material/School';
const Acadmic = () => {
    return (
        <div className="article-outter">
              <div className='upper-spacing'></div>
              <div className="page-title-div">
                <h1 className="page-title">Academic</h1>
                <div className="page-title-icon">
                    <SchoolIcon fontSize="large" sx={{ width: "100%" }} />
                </div>
              </div>
              <LCAC/>
              <div className='upper-spacing-two'></div>
        </div>
    )
}

export default Acadmic;