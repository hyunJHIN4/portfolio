import "./ProjectCard.css";

export default function ProjectCard({ title, description, tags, image, link, smallTitle }) {
  const action = (
    <>
      <span>Read more (◕‿◕)</span>
      <span className="project-card-arrow" aria-hidden="true">
        ↗
      </span>
    </>
  );

  return (
    <article className="project-card">
      {/* Picture across the top third of the card */}
      <div className="project-card-media">
        {image ? (
          <img
            className="project-card-image"
            src={`${import.meta.env.BASE_URL}${image}`}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="project-card-image project-card-image--empty">Add image</div>
        )}
      </div>

      <div className="project-card-content">
        <h3 className={`project-card-title${smallTitle ? " project-card-title--small" : ""}`}>{title}</h3>
        <p className="project-card-description">{description}</p>
        <ul className="project-card-tags" aria-label="Tags">
          {tags.map((tag) => (
            <li className="project-card-tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>
        <hr className="project-card-divider" />
        {link ? (
          // The ::after on this link stretches over the whole card, so clicking
          // anywhere on the card opens the case study.
          <a
            className="project-card-action project-card-link"
            href={link}
            aria-label={`Read more: ${title}`}
            {...(/^https?:/.test(link) ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            {action}
          </a>
        ) : (
          <div className="project-card-action">{action}</div>
        )}
      </div>
    </article>
  );
}
