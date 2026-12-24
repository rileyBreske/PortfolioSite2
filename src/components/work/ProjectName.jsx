/** A product name set in two weights, the same way everywhere it appears. */
function ProjectName({ project }) {
  const split = project.title.length - project.second.length;
  return (
    <>
      {project.title.slice(0, split)}
      <span className="second">{project.second}</span>
    </>
  );
}

export default ProjectName;
