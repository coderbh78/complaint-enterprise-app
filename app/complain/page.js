'use client';
export default function Complain() {
  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    await fetch('/api/complaints', { method:'POST', body:formData });
    alert('Submitted Successfully');
    e.target.reset();
  }
  return (
    <form onSubmit={handleSubmit} style={{padding:40}}>
      <input name="name" placeholder="নাম" required /><br/><br/>
      <input name="address" placeholder="ঠিকানা" required /><br/><br/>
      <textarea name="complaint" placeholder="অভিযোগ" required /><br/><br/>
      <input type="file" name="image" /><br/><br/>
      <button type="submit">জমা দিন</button>
    </form>
  );
}
