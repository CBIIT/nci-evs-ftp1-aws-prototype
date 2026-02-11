export default function Directory({folders, files, prefix, onFolderSelect }) {
    let indexKey = 0;

    let parentPrefix = null;
    if (prefix && prefix.length > 0) {
        const secondLastSlashIndex = prefix.length > 1 ? prefix.lastIndexOf('/', prefix.length - 2) : - 1;
        console.log('Index : ', prefix, secondLastSlashIndex);
        parentPrefix = (secondLastSlashIndex >= 0) ? prefix.substring(0, secondLastSlashIndex + 1) : '';
    }
    console.log('Parent Prefix: ', parentPrefix);

    function formatDateTime(str) {
        if (!str || str.length < 1) {
            return ' -';
        }
        const date = new Date(str);
        return (
            [ date.getFullYear(),
            '-',
            String(date.getMonth() + 1).padStart(2, '0'),
            '-',
            String(date.getDate()).padStart(2, '0'),
            ' ',
            String(date.getHours()).padStart(2, '0'),
            ':',
            String(date.getMinutes()).padStart(2, '0')].join('')
        );
    }

    function formatCompactNumber(number) {
        if (!number || number < 1000) {
            return number.toString();
        } else if (number >= 1000 && number < 1000000) {
            return (number / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
        } else if (number >= 1000000 && number < 1000000000) {
            return (number / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
        } else if (number >= 1000000000) {
            return (number / 1000000000).toFixed(1).replace(/\.0$/, '') + 'B';
        }
    }

    return (
        <section className="section">
            <a id="min-content" tabIndex="-1" target="_top"></a>
            <div id="block-nci-barrio-content" className="block block-system block-system-main-block">
                <h2>
                    <span property="schema:name"
                          className="field field--name-title field--type-string field--label-hidden">EVS FTP</span>
                </h2>
                <div className="content">
                    <article data-history-node-id="169" about="/ftptemplate" typeof="schema:WebPage"
                             className="node node--type-page node--view-mode-full clearfix">
                        <table id="indexlist">
                            <tbody>
                            <tr key={indexKey++} className="indexhead">
                                <th className="indexcolicon">&nbsp;</th>
                                <th className="indexcolname"><a href="/ftp1/?C=N;O=D" target="_top">Name</a></th>
                                <th className="indexcollastmod"><a href="/ftp1/?C=M;O=A" target="_top">Last modified</a></th>
                                <th className="indexcolsize"><a href="/ftp1/?C=S;O=A" target="_top">Size</a></th>
                                <th className="indexcoldesc"><a href="/ftp1/?C=D;O=A" target="_top">Description</a></th>
                            </tr>
                            <tr key={indexKey++} className="indexbreakrow">
                                <th colSpan="5">
                                    <hr/>
                                </th>
                            </tr>

                            { (parentPrefix != null) &&
                            <tr key={indexKey++} className={(indexKey % 2 === 0) ? "even" : "odd"}>
                                <td className="indexcolicon">&nbsp;</td>
                                <td className="indexcolname"><a href="#"
                                                                target="_top" onClick={() => {onFolderSelect(parentPrefix)}}>Parent Directory</a></td>
                                <td className="indexcollastmod">&nbsp;</td>
                                <td className="indexcolsize"> -</td>
                                <td className="indexcoldesc">&nbsp;</td>
                            </tr>
                            }
                            { folders.map((folder) => (
                                <tr key={indexKey++} className={(indexKey % 2 === 0) ? "even" : "odd"}>
                                    <td className="indexcolicon">&nbsp;</td>
                                    <td className="indexcolname"><a href="#"
                                                                    target="_top" onClick={() => {onFolderSelect(folder.Prefix)}}>{folder.Prefix.slice(prefix.length)}</a></td>
                                    <td className="indexcollastmod"> -</td>
                                    <td className="indexcolsize"> -</td>
                                    <td className="indexcoldesc">&nbsp;</td>
                                </tr>
                            )) }
                            { files.map((file) => (
                                <tr key={indexKey++} className={(indexKey % 2 === 0) ? "even" : "odd"}>
                                    <td className="indexcolicon">&nbsp;</td>
                                    <td className="indexcolname"><a href={`/ftp1/${file.Key}`}
                                                                    target="_top">{file.Key.slice(prefix.length)}</a></td>
                                    <td className="indexcollastmod">{formatDateTime(file.LastModified)}</td>
                                    <td className="indexcolsize">{formatCompactNumber(file.Size)}</td>
                                    <td className="indexcoldesc">&nbsp;</td>
                                </tr>
                            )) }
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/" target="_top">Parent Directory</a></td>*/}
                            {/*    <td className="indexcollastmod">&nbsp;</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/.bash_history"*/}
                            {/*                                    target="_top">.bash_history</a></td>*/}
                            {/*    <td className="indexcollastmod">2016-07-05 14:15</td>*/}
                            {/*    <td className="indexcolsize"> 12</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/ACC-AHA_EHR_Terminology/"*/}
                            {/*                                    target="_top">ACC-AHA_EHR_Terminology/</a></td>*/}
                            {/*    <td className="indexcollastmod">2024-10-29 19:21</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/BiomedGT/" target="_top">BiomedGT/</a></td>*/}
                            {/*    <td className="indexcollastmod">2017-01-23 19:36</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/CBDD/" target="_top">CBDD/</a></td>*/}
                            {/*    <td className="indexcollastmod">2022-11-02 14:57</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/CCPS/" target="_top">CCPS/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-08-27 18:11</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/CDISC/" target="_top">CDISC/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-09-08 16:25</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/CDR/" target="_top">CDR/</a></td>*/}
                            {/*    <td className="indexcollastmod">2023-10-02 14:39</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/CPTAC/" target="_top">CPTAC/</a></td>*/}
                            {/*    <td className="indexcollastmod">2023-01-09 19:48</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/CTCAE/" target="_top">CTCAE/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-09-11 16:56</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/CTDC/" target="_top">CTDC/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-02-26 14:17</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/CTRP/" target="_top">CTRP/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-11-25 18:19</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/CareLex/" target="_top">CareLex/</a></td>*/}
                            {/*    <td className="indexcollastmod">2022-11-02 13:48</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/Cellosaurus/" target="_top">Cellosaurus/</a>*/}
                            {/*    </td>*/}
                            {/*    <td className="indexcollastmod">2025-04-07 16:55</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/EDQM-HealthCare/"*/}
                            {/*                                    target="_top">EDQM-HealthCare/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-11-25 18:54</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/FDA/" target="_top">FDA/</a></td>*/}
                            {/*    <td className="indexcollastmod">2022-11-30 17:26</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/FMT/" target="_top">FMT/</a></td>*/}
                            {/*    <td className="indexcollastmod">2007-09-05 20:10</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/GAIA/" target="_top">GAIA/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-03-06 13:39</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/GDC/" target="_top">GDC/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-11-25 21:50</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/GENC/" target="_top">GENC/</a></td>*/}
                            {/*    <td className="indexcollastmod">2022-11-02 14:30</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/HemOnc/" target="_top">HemOnc/</a></td>*/}
                            {/*    <td className="indexcollastmod">2024-08-28 13:56</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/ICDC/" target="_top">ICDC/</a></td>*/}
                            {/*    <td className="indexcollastmod">2022-11-02 16:55</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/ICH/" target="_top">ICH/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-09-16 22:23</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/MED-RT/" target="_top">MED-RT/</a></td>*/}
                            {/*    <td className="indexcollastmod">2024-03-05 20:36</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/Mapped_ICDO/" target="_top">Mapped_ICDO/</a>*/}
                            {/*    </td>*/}
                            {/*    <td className="indexcollastmod">2025-11-25 21:52</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/Mappings/" target="_top">Mappings/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-01-27 19:53</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/Misc/" target="_top">Misc/</a></td>*/}
                            {/*    <td className="indexcollastmod">2022-11-30 19:56</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/NCI_Metathesaurus/"*/}
                            {/*                                    target="_top">NCI_Metathesaurus/</a></td>*/}
                            {/*    <td className="indexcollastmod">2024-04-08 17:42</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/NCI_Thesaurus/"*/}
                            {/*                                    target="_top">NCI_Thesaurus/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-11-28 15:34</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/NCPDP/" target="_top">NCPDP/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-02-24 14:52</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/NDF-RT/" target="_top">NDF-RT/</a></td>*/}
                            {/*    <td className="indexcollastmod">2024-04-15 19:27</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/Notice-March2009.txt"*/}
                            {/*                                    target="_top">Notice-March2009.txt</a></td>*/}
                            {/*    <td className="indexcollastmod">2009-05-14 16:56</td>*/}
                            {/*    <td className="indexcolsize">2.6K</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/OORO/" target="_top">OORO/</a></td>*/}
                            {/*    <td className="indexcollastmod">2024-09-03 16:07</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/PCDC/" target="_top">PCDC/</a></td>*/}
                            {/*    <td className="indexcollastmod">2023-04-07 14:46</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/Pediatric_Terminologies/"*/}
                            {/*                                    target="_top">Pediatric_Terminologies/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-02-18 13:37</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/SEER/" target="_top">SEER/</a></td>*/}
                            {/*    <td className="indexcollastmod">2022-11-02 14:53</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/SeroNet/" target="_top">SeroNet/</a></td>*/}
                            {/*    <td className="indexcollastmod">2022-12-08 19:53</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/ThesaurusSemantics/"*/}
                            {/*                                    target="_top">ThesaurusSemantics/</a></td>*/}
                            {/*    <td className="indexcollastmod">2010-06-07 15:07</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/UBERON/" target="_top">UBERON/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-01-02 19:03</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/mCode/" target="_top">mCode/</a></td>*/}
                            {/*    <td className="indexcollastmod">2024-08-28 14:50</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="even">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/rdf/" target="_top">rdf/</a></td>*/}
                            {/*    <td className="indexcollastmod">2017-12-11 16:40</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            {/*<tr className="odd">*/}
                            {/*    <td className="indexcolicon">&nbsp;</td>*/}
                            {/*    <td className="indexcolname"><a href="/ftp1/upload/" target="_top">upload/</a></td>*/}
                            {/*    <td className="indexcollastmod">2025-09-11 01:40</td>*/}
                            {/*    <td className="indexcolsize"> -</td>*/}
                            {/*    <td className="indexcoldesc">&nbsp;</td>*/}
                            {/*</tr>*/}
                            <tr key={indexKey++} className="indexbreakrow">
                                <th colSpan="5">
                                    <hr/>
                                </th>
                            </tr>
                            </tbody>
                        </table>
                    </article>

                </div>
            </div>
        </section>
    );
}