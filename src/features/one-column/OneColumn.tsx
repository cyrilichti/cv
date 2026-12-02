import Identity from "./Identity";
import Skills from "./Skills";
import Certifications from "./Certifications";
import Profile from "./Profile";
import Experiences from "./Experiences";
import Educations from "./Educations";
import A4 from "../../components/A4";
import CvActions from "../../components/CvActions";
import { executiveData } from "./data/executive";
import { useCvDocumentMeta } from "../../hooks/useCvDocumentMeta";
import { useCvTheme } from "../../hooks/useCvTheme";

function OneColumn() {
  useCvDocumentMeta();
  const themeControl = useCvTheme();

  return (
    <div className="cv-theme min-h-screen bg-cv-page p-4 print:h-auto print:p-0 print:bg-white" data-theme={themeControl.theme}>
      <CvActions themeControl={themeControl} />
      <A4>
        <Identity identity={executiveData.identity} />
        <main className="flex flex-1">
          <section className="flex w-full flex-col">
            <Profile profile={executiveData.profile} />
            <Experiences experiences={executiveData.experiences} />
            <Skills skills={executiveData.skills} />
            <Certifications certifications={executiveData.certifications} />
            <Educations educations={executiveData.educations} />
          </section>
        </main>
      </A4>
    </div>
  );
}

export default OneColumn;
