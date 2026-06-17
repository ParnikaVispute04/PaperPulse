// SubmitPaper.jsx
import { useState } from 'react';

export default function SubmitPaper() {
  const [title, setTitle] = useState('');
  const [author, setauthor] = useState('');
  const [abstract, setAbstract] = useState('');
  const [pdfFile, setPdfFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('author', author);
    formData.append('abstract', abstract);
    formData.append('document', pdfFile);

    try {
      const response = await fetch('http://localhost:3000/api/papers/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        alert('Paper submitted successfully');
      } else {
        alert('Failed to submit paper');
      }
    } catch (error) {
      console.error('Error submitting paper:', error);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Submit a New Paper</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          placeholder="author"
          value={author}
          onChange={(e) => setauthor(e.target.value)}
          required
          className="w-full border p-2 rounded"
        />
        <textarea
          placeholder="Abstract"
          value={abstract}
          onChange={(e) => setAbstract(e.target.value)}
          required
          className="w-full border p-2 rounded"
        />
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setPdfFile(e.target.files[0])}
          required
          className="w-full border p-2 rounded"
        />
        <button type="submit" className="px-4 py-2 bg-teal-500 text-white rounded">
          Submit Paper
        </button>
      </form>
    </div>
  );
}
