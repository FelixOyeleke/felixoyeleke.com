import Link from "next/link";
import { ArticleHeader, Tldr } from "@/components/Article";
import { site } from "@/lib/content";
import { breadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";

const path = "/research/sonar-foundation-model";
const title = "SonarFM: A Foundation Model for Side-Scan Sonar";
const description =
  "A research programme by Felix Oyeleke: a self-supervised foundation model that learns the acoustic structure of side-scan sonar, a benchmark for testing it across surveys, and language-guided tools built on it.";

export const metadata = pageMetadata({
  path,
  title: "SonarFM: A Foundation Model for Side-Scan Sonar",
  description,
  type: "article",
});

const researchJsonLd = {
  "@context": "https://schema.org",
  "@type": "ResearchProject",
  "@id": `${site.url}${path}#project`,
  name: title,
  description,
  url: `${site.url}${path}`,
  keywords: [
    "side-scan sonar",
    "foundation model",
    "self-supervised learning",
    "vision transformer",
    "JEPA",
    "masked image modelling",
    "ocean mapping",
  ],
  founder: { "@id": `${site.url}/#person` },
};

const facts = [
  { label: "Status", value: "In planning, December 2026" },
  { label: "Focus", value: "Self-supervised representation learning for side-scan sonar" },
  { label: "Model", value: "Vision Transformer encoder, starting at roughly 100–300M parameters, with size set by experiment" },
  { label: "Methods", value: "Masked image modelling, joint-embedding predictive architecture (JEPA) and self-distillation, compared head to head" },
  { label: "Data", value: "Raw side-scan records with their acquisition settings, from public archives and independent surveys held out for testing" },
];

export default function SonarFoundationModelPage() {
  return (
    <main className="article">
      <JsonLd data={researchJsonLd} />
      <JsonLd data={breadcrumbJsonLd({ name: "Research", path: "/research" }, { name: "SonarFM", path })} />
      <Link className="back-link" href="/research">
        ‹ All research
      </Link>

      <ArticleHeader
        eyebrow="Research · Programme in planning · 2026"
        title={title}
        lede="Language models for ocean science already exist. What does not yet exist is a model that understands sonar itself: one that learns the acoustic structure of the seabed from large volumes of unlabelled survey data and carries it to surveys, sonars and seabeds it has never seen."
        tags={["Side-scan sonar", "Foundation models", "Self-supervised learning", "Computer vision"]}
      />

      <Tldr>
        SonarFM is a research programme I am planning in three parts: a self-supervised foundation model for side-scan
        sonar, a benchmark that tests it on surveys it was not trained on, and tools that let a surveyor question a
        survey in plain language with the model supplying the evidence.
      </Tldr>

      <div className="article-body">
        <dl className="fact-list">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <h2>Why sonar needs its own model</h2>
        <p>
          Most machine learning on side-scan sonar today starts from scratch for each task and each survey. A detector
          is trained on one set of labelled boulders, in one area, from one sonar, and is then asked to work somewhere
          else. That is the gap my <Link href="/projects/automated-boulder-detection">boulder detection research</Link>{" "}
          kept running into: labels are slow to make, and a model that performs well on one mosaic says little about
          the next.
        </p>
        <p>
          Foundation models closed that gap for photographs by learning general visual features from very large amounts
          of unlabelled images. Side-scan sonar is different enough that those features may not carry over. Its images
          are built from acoustic returns, not light. Brightness depends on grazing angle, range and seabed type. Objects
          are read as much from the shadow behind them as from the return in front. Along-track and across-track mean
          different things, and the geometry changes with altitude and frequency.
        </p>
        <p>
          SonarFM asks whether a model trained on sonar alone, without labels, can learn those structures well enough
          to be a better starting point for every downstream task than a general-purpose image model.
        </p>

        <h2>The central experiment</h2>
        <p>
          Training from scratch is not automatically better. A 2026 study on mine-like objects found that
          self-supervised pretraining on a small set of in-domain sonar images could match or beat a large
          general-purpose vision model, yet continuing to pretrain the general model on sonar made it worse. That
          makes the choice of starting point the question to answer, not an assumption. The first paper compares the
          same encoder four ways:
        </p>
        <ul>
          <li>a general-purpose vision model used as it is;</li>
          <li>the same model given further self-supervised training on sonar;</li>
          <li>a model trained from random initialisation on sonar alone;</li>
          <li>a model trained on sonar together with its acquisition settings.</li>
        </ul>
        <p>
          Each is scored on surveys, sonar systems and seabeds it never saw in training. Cross-survey generalisation is
          the result that matters. A high detection score on one familiar mosaic is not.
        </p>

        <h2>Data</h2>
        <p>
          The model will learn from raw side-scan records rather than finished mosaics. A mosaic is resampled and
          stitched onto a map, which removes the ping-by-ping structure the model is meant to learn: slant range, the
          relationship between highlight and shadow, and the difference between along-track and across-track. Reading
          raw formats is already part of the processing pipeline I build in{" "}
          <Link href="/projects/dolphin-explorer">Dolphin Explorer</Link>.
        </p>
        <p>
          Each record keeps its acquisition context: frequency, range, altitude, navigation and survey metadata. In real
          archives those fields are often missing or inconsistent, so the model is trained to work without them as
          well as with them.
        </p>
        <p>
          Pretraining draws on public archives, such as the marine geophysical data held by NOAA’s National Centers for
          Environmental Information, so that the model can be released openly. Independent surveys are held back for
          evaluation, and data is always split by survey, never by tile, so that overlapping tiles cannot inflate the
          results.
        </p>

        <h2>SonarBench</h2>
        <p>
          The second part is a benchmark for side-scan sonar models: detection, seabed classification, segmentation and,
          above all, transfer between surveys and sonar systems. Unlabelled sonar is plentiful; carefully labelled sonar
          from many surveys is not, and building it is the most demanding part of the programme. My existing boulder
          annotations are one starting point.
        </p>

        <h2>Language-guided sonar intelligence</h2>
        <p>
          The third part connects SonarFM to an open-weight language model and to Dolphin Explorer, so that a surveyor
          could ask questions such as:
        </p>
        <ul>
          <li>Where are the likely boulder fields in this survey?</li>
          <li>Find areas that look acoustically similar to this one.</li>
          <li>How does the seabed differ between these two surveys?</li>
          <li>Why was this area flagged?</li>
        </ul>
        <p>
          The language model handles the conversation; SonarFM supplies the evidence. Explanations come from the model’s
          own outputs, such as the most similar tiles and the parts of the image it responded to, and the language model
          only puts that evidence into words. It does not invent the reasons.
        </p>

        <h2>Plan</h2>
        <ul>
          <li>
            <strong>First milestone.</strong> A reproducible study of whether general-purpose vision models transfer to
            side-scan sonar, and whether sonar-specific pretraining improves results on unseen surveys. It uses public
            data and existing labels, and it produces the baselines for everything that follows.
          </li>
          <li>
            <strong>SonarFM.</strong> The foundation model itself, its training data and the comparison of starting
            points.
          </li>
          <li>
            <strong>SonarBench.</strong> The benchmark, with labelled data from multiple surveys and sonar systems.
          </li>
          <li>
            <strong>Sonar intelligence.</strong> The language-guided tools, built into Dolphin Explorer.
          </li>
        </ul>
        <p>
          The work is at the planning stage. Results will be published here as they come in. For research
          collaboration, data partnerships or to discuss the programme, <Link href="/about#contact">get in touch</Link>.
        </p>

        <h2>References</h2>
        <ul>
          <li>
            He, K., Chen, X., Xie, S., Li, Y., Dollár, P. and Girshick, R. (2022).{" "}
            <a href="https://arxiv.org/abs/2111.06377" target="_blank" rel="noreferrer">
              Masked Autoencoders Are Scalable Vision Learners
            </a>
            . CVPR 2022.
          </li>
          <li>
            Assran, M. et al. (2023).{" "}
            <a href="https://arxiv.org/abs/2301.08243" target="_blank" rel="noreferrer">
              Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture
            </a>
            . CVPR 2023.
          </li>
          <li>
            Oquab, M. et al. (2024).{" "}
            <a href="https://arxiv.org/abs/2304.07193" target="_blank" rel="noreferrer">
              DINOv2: Learning Robust Visual Features without Supervision
            </a>
            . Transactions on Machine Learning Research.
          </li>
          <li>
            <a href="https://arxiv.org/abs/2604.00383" target="_blank" rel="noreferrer">
              Mine-JEPA: In-Domain Self-Supervised Learning for Mine-Like Object Classification in Side-Scan Sonar
            </a>{" "}
            (2026). arXiv:2604.00383.
          </li>
          <li>
            Bi, Z. et al. (2024).{" "}
            <a href="https://aclanthology.org/2024.acl-long.184" target="_blank" rel="noreferrer">
              OceanGPT: A Large Language Model for Ocean Science Tasks
            </a>
            . ACL 2024.
          </li>
          <li>
            NOAA National Centers for Environmental Information.{" "}
            <a href="https://www.ngdc.noaa.gov/mgg/surveys.html" target="_blank" rel="noreferrer">
              Marine geophysical data archives
            </a>
            .
          </li>
        </ul>

        <h2>Related</h2>
        <ul>
          <li>
            <Link href="/research">All research</Link>
          </li>
          <li>
            <Link href="/projects/automated-boulder-detection">Automated boulder detection on side-scan sonar mosaics</Link>
          </li>
          <li>
            <Link href="/projects/dolphin-explorer">Dolphin Explorer: marine survey data software</Link>
          </li>
          <li>
            <Link href="/blog/understanding-side-scan-sonar-processing">Understanding side-scan sonar processing</Link>
          </li>
          <li>
            <Link href="/blog/visual-tokenization-of-sonar-data">Visual tokenization of sonar data</Link>
          </li>
        </ul>
      </div>
    </main>
  );
}
