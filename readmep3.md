sudo apt update
sudo apt install ansible -y

mkdir ansible-hello-world
cd ansible-hello-world
code .

# inventory.ini
[all]
localhost ansible_connection=local

# playbook.yml
---
- name: Universal Welcome Playbook
  hosts: all
  tasks:
    - name: Print a greeting message
      ansible.builtin.debug:
        msg: "Hello World! Welcome to Ansible Automation."

ansible-playbook -i inventory.ini playbook.yml