import Picture from './Picture.jsx'

// 조각보 장식. 그림 네 장을 받는다.
export default function Quilt({ pics }) {
  return (
    <div className="quilt" aria-hidden="true">
      <i className="q1"><Picture id={pics[0]} /></i>
      <i className="q2" />
      <i className="q3"><Picture id={pics[1]} /></i>
      <i className="q4" />
      <i className="q5"><Picture id={pics[2]} /></i>
      <i className="q6" />
      <i className="q7"><Picture id={pics[3]} /></i>
      <i className="q8" />
    </div>
  )
}
