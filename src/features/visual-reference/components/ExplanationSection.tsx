import type { SceneSection } from '../visual-reference.types';
import RelatedConcepts from './RelatedConcepts';
interface Props {
  section: SceneSection;
}

export default function ExplanationSection({
  section
}: Props) {

  switch (section.type) {

    case 'text':
      return (
        <div className="vr-content-section">
          <h3>{section.title}</h3>
          <p>{section.content}</p>
        </div>
      );

    case 'list':
      return (
        <div className="vr-content-section">
          <h3>{section.title}</h3>

          {section.items.map((item, index) => (
            <div className="vr-point" key={index}>
              <span>✓</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      );

    case 'code':
      return (
        <div className="vr-content-section">
          <h3>{section.title}</h3>

          <pre>
            <code>{section.content}</code>
          </pre>
        </div>
      );

    case 'table':
      return (
        <div className="vr-content-section">
          <h3>{section.title}</h3>

          <div className="vr-table-wrapper">
            <table className="vr-table">
              <thead>
                <tr>
                  {section.headers.map((header, index) => (
                    <th key={index} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {section.rows.map((row, index) => (
                  <tr key={index}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case 'related-concepts':
      return (
      <RelatedConcepts
         title={section.title}
         items={section.items}
        />
       );

    case 'callout':
      return (
        <div className="vr-callout">
          <small>{section.title}</small>
          <p>{section.content}</p>
        </div>
      );

    default:
      return null;
  }
}