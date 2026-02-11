import logoImg from './assets/evs-logo_1.png';
import Directory from "./components/Directory.jsx";
import {useEffect, useState} from "react";
import {fetchEvsDownload} from "./store/https.js";

function App() {

    const [evsFolder, setEvsFolder] = useState();
    const [evsPrefix, setEvsPrefix] = useState('');

    useEffect(() => {
        async function fetchEvsFolder() {
            try {
                const folder = await fetchEvsDownload(evsPrefix);
                console.log('Folder Content: ', folder);
                setEvsFolder(folder);
            } catch (error) {
                console.error(error);
            }
        }
        fetchEvsFolder();
    }, [evsPrefix]);

    const folders = (evsFolder && evsFolder.CommonPrefixes) ? evsFolder.CommonPrefixes : [];
    const files = (evsFolder && evsFolder.Contents) ? evsFolder.Contents : [];

    function handleFolderClick(newPrefix) {
        console.log('handleFolderClick: ', newPrefix);
        setEvsPrefix(newPrefix);
    }

    return (
    <>
      <header>
          <nav className="navbar bg-white" id="navbar-top">
              <div className="container">
                  <img src={logoImg} alt="Stylized globe" />
              </div>
          </nav>
          <div id="utility-bar">
              <div className="container">
                  <div className="row"><div className="utility">
                      <span><a href="#" className="ext" title="(opens in new window)">National Cancer Institute</a> </span>
                  </div> </div>
              </div>
          </div>
          <nav className="navbar navbar-expand-lg navbar-dark bg-dark" id="navbar-main">
              <div className="container">
                  <div className="collapse navbar-collapse" id="CollapsingNavbar">
                      <nav role="navigation" className="block block-menu navigation menu--main">
                          <ul className="clearfix nav navbar-nav" id="menu_main">
                              <li className="nav-item"><a href="#" className="nav-link" target="_top">Home</a></li>
                              <li className="nav-item"><a href="#" className="nav-link" target="_top">About EVS</a></li>
                              <li className="nav-item"><a href="#" className="nav-link" target="_top">Tools</a></li>
                              <li className="nav-item"><a href="#" className="nav-link" target="_top">History</a></li>
                              <li className="nav-item"><a href="#" className="nav-link" target="_top">Support</a></li>
                              <li className="nav-item"><a href="#" className="nav-link" target="_top">EVS Web Downloads</a></li>
                          </ul>
                      </nav>
                  </div>
              </div>
          </nav>
      </header>
      <div id="main" className="container">
          <div className="row">
          <main className="col main-content">
              <Directory files={files} folders={folders} prefix={evsPrefix} onFolderSelect={handleFolderClick}/>
          </main>
          </div>
      </div>
    </>
  );
}

export default App;
