"use client";
import apiRequest from "@/context/apiRequest";
import {
  Button,
  Flex,
  Typography,
  Form,
  Input,
  Col,
  Row,
  Radio,
  Divider,
  Select,
  message,
} from "antd";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AiTwotoneLeftCircle } from "react-icons/ai";
const Page = () => {
  const [form] = Form.useForm();
  const params = useParams();
  const router = useRouter();
  const userData = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const response = await apiRequest(
        process.env.NEXT_PUBLIC_URL,
        {
          method: "get",
          url: `userByAdmin?id=${params.id}`,
        },
        router
      );
      return response;
    },
    enabled: params.id ? true : false,
  });
  
  console.log("dataa", userData?.data?.data);

  return (
    <div>
      <Row
        justify="space-between"
        align="middle"
        style={{ marginBlock: "3rem" }}
      >
        <Flex align="middle">
          <Button
            htmlType="button"
            style={{ marginRight: 5 }}
            type="dashed"
            size="large"
            icon={
              <AiTwotoneLeftCircle style={{ paddingBottom: 2 }} size={28} />
            }
            onClick={() => router.back()}
          />
          <Typography.Title style={{ marginBottom: 0 }}>
            User Detail's
          </Typography.Title>
        </Flex>

        <Button
          size="large"
          type="primary"
          onClick={() => router.push("/admin/forms/add-form")}
        >
          Create Form
        </Button>
      </Row>
      <Flex>
        <Col span={14}>
          <Row>
            <Typography.Text style={{ marginRight: 5 }}>
              User Name:
            </Typography.Text>
            <Typography.Text style={{ marginBottom: 0 }}>
              {userData?.data?.data?.user_name}
            </Typography.Text>
          </Row>
          <Row>
            <Typography.Text style={{ marginRight: 5 }}>
              First Name:
            </Typography.Text>
            <Typography.Text style={{ marginBottom: 0 }}>
              {userData?.data?.data?.first_name}
            </Typography.Text>
          </Row>
        </Col>
      </Flex>
    </div>
  );
};

export default Page;
