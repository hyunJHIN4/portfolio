import "./ProjectCard.css";

export default function ProjectCard({ title, image, tags, priority = false }) {
  return (
    <article className="project-card">
      <img
        className="project-card-image"
        src={`${import.meta.env.BASE_URL}${image}`}
        alt={title}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
      <h3 className="project-card-title">{title}</h3>
      <div className="project-card-tags">
        {tags.map((tag) => (
          <span className="project-card-tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
