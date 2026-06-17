import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import {
  HiAnnotation,
  HiArrowNarrowUp,
  HiDocumentText,
  HiOutlineUserGroup,
} from 'react-icons/hi';
import { Button, Table } from 'flowbite-react';
import { Link } from 'react-router-dom';

export default function DashboardComp() {
  const [users, setUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [posts, setPosts] = useState([]);
  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchData = async (url, setter) => {
      try {
        const res = await fetch(url);
        const data = await res.json();
        if (res.ok) setter(data);
      } catch (error) {
        console.log(error.message);
      }
    };

    if (currentUser.isAdmin) {
      fetchData('/api/user/getusers?limit=5', (data) => setUsers(data.users));
      fetchData('/api/post/getposts?limit=5', (data) => setPosts(data.posts));
      fetchData('/api/comment/getcomments?limit=5', (data) => setComments(data.comments));
    }
  }, [currentUser]);

  return (
    <div className="p-3 md:mx-auto">
      <div className="flex-wrap flex gap-4 justify-center">
        <StatCard title="Total Users" icon={HiOutlineUserGroup} count={users.length} />
        <StatCard title="Total Comments" icon={HiAnnotation} count={comments.length} />
        <StatCard title="Total Posts" icon={HiDocumentText} count={posts.length} />
      </div>
      <div className="flex flex-wrap gap-4 py-3 mx-auto justify-center">
        <RecentTable title="Recent Users" data={users} link="/dashboard?tab=users" />
        <RecentTable title="Recent Comments" data={comments} link="/dashboard?tab=comments" />
        <RecentTable title="Recent Posts" data={posts} link="/dashboard?tab=posts" />
      </div>
    </div>
  );
}

function StatCard({ title, icon: Icon, count }) {
  return (
    <div className="flex flex-col p-3 dark:bg-slate-800 gap-4 md:w-72 w-full rounded-md shadow-md">
      <div className="flex justify-between">
        <h3 className="text-gray-500 text-md uppercase">{title}</h3>
        <Icon className="bg-teal-600 text-white rounded-full text-5xl p-3 shadow-lg" />
      </div>
      <p className="text-2xl">{count}</p>
    </div>
  );
}

function RecentTable({ title, data, link }) {
  return (
    <div className="flex flex-col w-full md:w-auto shadow-md p-2 rounded-md dark:bg-gray-800">
      <div className="flex justify-between p-3 text-sm font-semibold">
        <h1 className="text-center p-2">{title}</h1>
        <Button outline gradientDuoTone="purpleToPink">
          <Link to={link}>See all</Link>
        </Button>
      </div>
      <Table hoverable>
        <Table.Head>
          <Table.HeadCell>{title === 'Recent Users' ? 'User Image' : 'Content'}</Table.HeadCell>
          <Table.HeadCell>Details</Table.HeadCell>
        </Table.Head>
        {data.map((item) => (
          <Table.Body key={item._id} className="divide-y">
            <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
              <Table.Cell>{item.content || item.username}</Table.Cell>
              <Table.Cell>{item.detail}</Table.Cell>
            </Table.Row>
          </Table.Body>
        ))}
      </Table>
    </div>
  );
}
